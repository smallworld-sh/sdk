export class SmallworldApiError extends Error {
    status;
    code;
    name = "SmallworldApiError";
    constructor(status, code, message) {
        super(message);
        this.status = status;
        this.code = code;
    }
}
export class SmallworldTransportError extends Error {
    method;
    path;
    name = "SmallworldTransportError";
    constructor(message, method, path, options) {
        super(message, options);
        this.method = method;
        this.path = path;
    }
}
const retryable = new Set([408, 429, 500, 502, 503, 504]);
export function delay(ms, signal) {
    signal?.throwIfAborted();
    return new Promise((resolve, reject) => {
        const abort = () => {
            clearTimeout(timer);
            reject(signal?.reason);
        };
        const timer = setTimeout(() => {
            signal?.removeEventListener("abort", abort);
            resolve();
        }, ms);
        signal?.addEventListener("abort", abort, { once: true });
    });
}
function retryDelay(response, attempt) {
    const hint = response.headers.get("retry-after");
    if (hint !== null) {
        const millis = /^\d+$/.test(hint.trim()) ? Number(hint) * 1000 : Date.parse(hint) - Date.now();
        if (Number.isFinite(millis))
            return Math.max(0, millis);
    }
    return 200 * 2 ** Math.min(attempt, 4);
}
async function apiError(response, signal) {
    let payload = null;
    try {
        payload = await response.json();
    }
    catch {
        signal?.throwIfAborted();
        // A proxy or a private deployment can reply without a JSON error envelope.
    }
    return new SmallworldApiError(response.status, typeof payload?.code === "string" ? payload.code : "http_error", typeof payload?.message === "string" ? payload.message : `Smallworld returned HTTP ${response.status}.`);
}
function pathSegment(value, key) {
    if (typeof value !== "string" || !value)
        throw new TypeError(`Provide a non-empty string for ${key}.`);
    // WHATWG fetch normalizes both raw and percent-encoded dot segments, changing the resource.
    if (value === "." || value === "..")
        throw new TypeError(`Fetch cannot address the literal ${key} "${value}" in a URL path segment.`);
    return encodeURIComponent(value);
}
export function endpointFactory(options) {
    if (typeof options.apiKey !== "string" || !options.apiKey.trim())
        throw new TypeError("Provide a Smallworld workspace API key.");
    const key = options.apiKey;
    const base = new URL(options.baseUrl ?? "https://api.smallworld.sh/api/v1");
    if (!["http:", "https:"].includes(base.protocol) || base.username || base.password || base.search || base.hash)
        throw new TypeError("Provide an HTTP(S) API base URL without credentials, query, or fragment.");
    base.pathname = base.pathname.replace(/\/+$/, "") || "/api/v1";
    const send = options.fetch ?? globalThis.fetch;
    const maxRetries = options.maxReadRetries ?? 2;
    if (!Number.isSafeInteger(maxRetries) || maxRetries < 0)
        throw new RangeError("maxReadRetries must be a non-negative integer.");
    return {
        define(method, path, settings = {}) {
            const queryKeys = new Set(settings.query);
            const pathKeys = new Set(Array.from(path.matchAll(/:([a-zA-Z0-9_]+)/g), (match) => match[1]));
            async function invoke(input = {}, request = {}) {
                const expanded = path.replace(/:([a-zA-Z0-9_]+)/g, (_, key) => pathSegment(input[key], key));
                const url = new URL(base.href + expanded);
                const body = Object.create(null);
                for (const [name, value] of Object.entries(input)) {
                    if (value === undefined || pathKeys.has(name))
                        continue;
                    if (method === "GET" || queryKeys.has(name))
                        url.searchParams.set(name, String(value));
                    else
                        body[name] = value;
                }
                const json = method === "PATCH" || settings.jsonBody || Object.keys(body).length ? JSON.stringify(body) : undefined;
                const headers = { Authorization: `Bearer ${key}`, ...(json !== undefined ? { "Content-Type": "application/json" } : {}) };
                const retries = method === "GET" ? maxRetries : 0;
                for (let attempt = 0;; attempt++) {
                    request.signal?.throwIfAborted();
                    let response;
                    try {
                        response = await send(url, { method, headers, body: json, redirect: "error", signal: request.signal });
                    }
                    catch (cause) {
                        request.signal?.throwIfAborted();
                        if (attempt >= retries)
                            throw new SmallworldTransportError(`Could not reach Smallworld for ${method} ${path}.`, method, path, { cause });
                        await delay(200 * 2 ** Math.min(attempt, 4), request.signal);
                        continue;
                    }
                    if (response.ok) {
                        if (settings.binary)
                            return response;
                        let text;
                        try {
                            text = await response.text();
                        }
                        catch (cause) {
                            request.signal?.throwIfAborted();
                            if (attempt >= retries)
                                throw new SmallworldTransportError(`Incomplete response from ${method} ${path}.`, method, path, { cause });
                            await delay(200 * 2 ** Math.min(attempt, 4), request.signal);
                            continue;
                        }
                        try {
                            return JSON.parse(text);
                        }
                        catch (cause) {
                            throw new SmallworldTransportError(`Invalid JSON from ${method} ${path}.`, method, path, { cause });
                        }
                    }
                    const waitMs = retryDelay(response, attempt);
                    if (attempt >= retries || !retryable.has(response.status) || waitMs > 5000)
                        throw await apiError(response, request.signal);
                    await response.body?.cancel();
                    await delay(waitMs, request.signal);
                }
            }
            return Object.assign(invoke, { method, path });
        },
    };
}
