import { delay, SmallworldApiError } from "./endpoint.js";
/** Text uses UTF-8. Bytes are encoded as standard base64 without a Node Buffer dependency. */
export function executionFile(path, content, options = {}) {
    if (typeof content === "string")
        return { path, content, encoding: "utf8", ...options };
    const chunks = [];
    for (let offset = 0; offset < content.length; offset += 8192)
        chunks.push(String.fromCharCode(...content.subarray(offset, offset + 8192)));
    return { path, content: btoa(chunks.join("")), encoding: "base64", ...options };
}
/** The local wait ended. A submitted remote execution can still be running. */
export class ExecutionWaitError extends Error {
    reason;
    name = "ExecutionWaitError";
    executionId;
    sessionId;
    worldId;
    userId;
    lastResponse;
    status;
    code;
    constructor(reason, context, cause) {
        const message = reason === "timeout"
            ? "The local execution wait reached its deadline. A submitted execution may still be running."
            : reason === "aborted"
                ? "The local execution wait was aborted. A submitted execution may still be running."
                : "The execution response could not be retrieved. A submitted execution may still be running.";
        super(message, { cause });
        this.reason = reason;
        this.executionId = context.executionId;
        this.sessionId = context.sessionId;
        this.worldId = context.worldId;
        this.userId = context.userId;
        this.lastResponse = context.lastResponse;
        if (cause instanceof SmallworldApiError) {
            this.status = cause.status;
            this.code = cause.code;
        }
    }
}
const defaultPolling = { initialIntervalMs: 200, maxIntervalMs: 1000, backoffMultiplier: 1.5 };
const maximumTimerMs = 2_147_483_647;
function waitSettings(defaults, options) {
    const timeoutMs = options.timeoutMs ?? defaults.timeoutMs ?? 60_000;
    const polling = {
        initialIntervalMs: options.polling?.initialIntervalMs ?? defaults.polling?.initialIntervalMs ?? defaultPolling.initialIntervalMs,
        maxIntervalMs: options.polling?.maxIntervalMs ?? defaults.polling?.maxIntervalMs ?? defaultPolling.maxIntervalMs,
        backoffMultiplier: options.polling?.backoffMultiplier ?? defaults.polling?.backoffMultiplier ?? defaultPolling.backoffMultiplier,
    };
    if (!Number.isSafeInteger(timeoutMs) || timeoutMs < 0 || timeoutMs > maximumTimerMs)
        throw new RangeError("timeoutMs must be an integer from 0 to 2147483647.");
    for (const interval of [polling.initialIntervalMs, polling.maxIntervalMs])
        if (!Number.isFinite(interval) || interval <= 0 || interval > maximumTimerMs)
            throw new RangeError("Polling intervals must be positive finite milliseconds up to 2147483647.");
    if (polling.maxIntervalMs < polling.initialIntervalMs)
        throw new RangeError("maxIntervalMs must be at least initialIntervalMs.");
    if (!Number.isFinite(polling.backoffMultiplier) || polling.backoffMultiplier < 1)
        throw new RangeError("backoffMultiplier must be finite and at least 1.");
    return { timeoutMs, polling };
}
function classify(response) {
    const status = response.execution.status;
    const pendingToolCalls = response.toolCalls.filter((call) => call.status === "pending");
    if (status === "requires_approval" || status === "pending" || (status === "running" && pendingToolCalls.length > 0))
        return { ...response, outcome: "requires_approval", pendingToolCalls };
    if (status === "running")
        return undefined;
    if (status === "completed" && response.execution.exitCode === 0 && response.execution.errorCode === null) {
        return {
            ...response,
            outcome: "success",
            execution: {
                ...response.execution,
                status: "completed",
                exitCode: 0,
                errorCode: null,
                // Completed executions return captured stdout and stderr, including empty strings.
                stdout: response.execution.stdout,
                stderr: response.execution.stderr,
            },
        };
    }
    return { ...response, outcome: "failure" };
}
async function boundedWait(context, timeoutMs, signal, work) {
    const controller = new AbortController();
    let timedOut = false;
    const timeout = () => {
        if (controller.signal.aborted)
            return;
        timedOut = true;
        controller.abort(new Error("Execution wait deadline reached"));
    };
    const abort = () => controller.abort(signal?.reason);
    if (signal?.aborted)
        abort();
    else
        signal?.addEventListener("abort", abort, { once: true });
    const timer = setTimeout(timeout, timeoutMs);
    if (timeoutMs === 0)
        timeout();
    let cancel;
    const cancellation = new Promise((_, reject) => {
        cancel = () => reject(controller.signal.reason);
        controller.signal.addEventListener("abort", cancel, { once: true });
    });
    try {
        controller.signal.throwIfAborted();
        return await Promise.race([work(controller.signal), cancellation]);
    }
    catch (cause) {
        if (!controller.signal.aborted && (cause instanceof TypeError || cause instanceof RangeError || !context.executionId))
            throw cause;
        throw new ExecutionWaitError(controller.signal.aborted ? (timedOut ? "timeout" : "aborted") : "transport", context, cause);
    }
    finally {
        clearTimeout(timer);
        signal?.removeEventListener("abort", abort);
        controller.signal.removeEventListener("abort", cancel);
    }
}
/** Execution POSTs are submitted once. Local cancellation and deadlines never cancel the remote job. */
export function executionResources(api, defaults = {}) {
    const executions = {
        start: api.define("POST", "/worlds/:worldId/execute", { query: ["toolCallDetails"] }),
        get: api.define("GET", "/executions/:executionId"),
        /** Fetch a known output by its IDs. The returned Response supports streaming, blob(), and arrayBuffer(). */
        download: api.define("GET", "/executions/:executionId/outputs/:outputId/content", { binary: true }),
    };
    async function poll(context, options, signal, initial, toolCallDetails) {
        let response = initial ?? (await executions.get({ executionId: context.executionId, toolCallDetails }, { signal }));
        const created = initial?.created;
        let intervalMs = options.polling.initialIntervalMs;
        for (;;) {
            if (created)
                response = { ...response, created: { ...created } };
            context.lastResponse = response;
            context.executionId = response.execution.id;
            context.sessionId = response.session.id;
            context.worldId = response.session.worldId;
            context.userId = response.session.userId;
            const outcome = classify(response);
            if (outcome)
                return outcome;
            await delay(intervalMs, signal);
            response = await executions.get({ executionId: response.execution.id, toolCallDetails }, { signal });
            intervalMs = Math.min(options.polling.maxIntervalMs, intervalMs * options.polling.backoffMultiplier);
        }
    }
    async function run(input, options = {}) {
        const settings = waitSettings(defaults, options);
        const context = { worldId: input.worldId, userId: input.userId, sessionId: input.sessionId };
        return boundedWait(context, settings.timeoutMs, options.signal, async (signal) => {
            const response = await executions.start(input, { signal });
            return poll(context, settings, signal, response, input.toolCallDetails);
        });
    }
    async function wait(input, options = {}) {
        const settings = waitSettings(defaults, options);
        const context = { executionId: input.executionId };
        return boundedWait(context, settings.timeoutMs, options.signal, (signal) => poll(context, settings, signal, undefined, input.toolCallDetails));
    }
    return { executions, run, wait };
}
