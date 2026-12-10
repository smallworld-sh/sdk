import type { RunResult } from "./execution.js";
/** A model-facing view. Keep the original result in the host for logs, full output and explicit file delivery. */
export declare function compactRunResult(result: RunResult, maxStreamChars?: number): {
    toolCalls?: {
        reason?: string | undefined;
        errorCode?: string | undefined;
        error?: string | undefined;
        id: string;
        integration: string;
        toolName: string;
        status: import("./wire.js").ToolCallStatus;
    }[] | undefined;
    pendingToolCalls?: import("./wire.js").ToolCallResponseDto[] | undefined;
    omittedFileChanges?: number | undefined;
    files?: {
        path: string;
        operation: "created" | "modified" | "deleted";
    }[] | undefined;
    outputFiles?: import("./wire.js").ExecutionOutputFilePublicDto[] | undefined;
    mountChanges?: import("./wire.js").MountChangePublicDto[] | undefined;
    outcome: "requires_approval" | "success" | "failure";
    executionId: string;
    sessionId: string;
    status: import("./wire.js").ExecutionPublicStatus;
    exitCode: number | null;
    errorCode: string | null;
    stdout: string | null;
    stderr: string | null;
    truncated: boolean;
    previewClipped: boolean;
};
