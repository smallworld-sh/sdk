/** A model-facing view. Keep the original result in the host for logs, full output and explicit file delivery. */
export function compactRunResult(result, maxStreamChars = 4000) {
    if (!Number.isSafeInteger(maxStreamChars) || maxStreamChars < 0)
        throw new RangeError("maxStreamChars must be a nonnegative integer.");
    const { execution } = result;
    const preview = (value) => {
        if (value === null || value.length <= maxStreamChars)
            return value;
        let headEnd = Math.ceil(maxStreamChars / 2);
        let tailStart = value.length - (maxStreamChars - headEnd);
        // Keep an astral character together when an output preview cuts through its surrogate pair.
        if (headEnd > 0 && /[\uD800-\uDBFF]/.test(value[headEnd - 1]) && /[\uDC00-\uDFFF]/.test(value[headEnd]))
            headEnd--;
        if (tailStart < value.length && /[\uDC00-\uDFFF]/.test(value[tailStart]) && /[\uD800-\uDBFF]/.test(value[tailStart - 1]))
            tailStart++;
        return value.slice(0, headEnd) + "\n[…]\n" + value.slice(tailStart);
    };
    return {
        outcome: result.outcome,
        executionId: execution.id,
        sessionId: result.session.id,
        status: execution.status,
        exitCode: execution.exitCode,
        errorCode: execution.errorCode,
        stdout: preview(execution.stdout),
        stderr: preview(execution.stderr),
        truncated: execution.truncated,
        previewClipped: [execution.stdout, execution.stderr].some((v) => v !== null && v.length > maxStreamChars),
        ...(execution.mountChanges?.length ? { mountChanges: execution.mountChanges } : {}),
        ...(execution.outputFiles?.length ? { outputFiles: execution.outputFiles } : {}),
        ...(execution.fileChanges?.length ? { files: execution.fileChanges.slice(0, 32).map(({ path, operation }) => ({ path, operation })) } : {}),
        ...(execution.fileChanges && execution.fileChanges.length > 32 ? { omittedFileChanges: execution.fileChanges.length - 32 } : {}),
        ...(result.outcome === "requires_approval" ? { pendingToolCalls: result.pendingToolCalls } : {}),
        // A shell pipeline can exit zero even when an upstream integration call failed.
        ...(result.toolCalls.length
            ? {
                toolCalls: result.toolCalls.map(({ id, integration, toolName, status, error, errorCode, reason }) => ({
                    id,
                    integration,
                    toolName,
                    status,
                    ...(error ? { error } : {}),
                    ...(errorCode ? { errorCode } : {}),
                    ...(status !== "completed" && reason ? { reason } : {}),
                })),
            }
            : {}),
    };
}
