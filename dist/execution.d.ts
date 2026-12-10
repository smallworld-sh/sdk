import type { EndpointFactory, RequestOptions } from "./endpoint.js";
import type * as Wire from "./wire.js";
/** The represented user's ID is required, including when reusing a session. */
export type RunInput = Omit<Wire.RequestExecutionPublicDto, "userId"> & {
    worldId: string;
    userId: string;
} & Wire.ExecutionDetailsQueryPublicDto;
export interface PollingOptions {
    /** Defaults to 200 ms. */
    initialIntervalMs?: number;
    /** Defaults to 1,000 ms. Must be at least initialIntervalMs. */
    maxIntervalMs?: number;
    /** Defaults to 1.5. Use 1 for a constant interval. */
    backoffMultiplier?: number;
}
export interface RunOptions extends RequestOptions {
    /** Local wait budget, including submission and reads. Defaults to 60,000 ms. */
    timeoutMs?: number;
    polling?: PollingOptions;
}
export type ExecutionDefaults = Omit<RunOptions, "signal">;
export type RunResult = (Wire.ExecutionPublicResponseDto & {
    outcome: "success";
    execution: Wire.ExecutionPublicResponseDto["execution"] & {
        status: "completed";
        exitCode: 0;
        errorCode: null;
        stdout: string;
        stderr: string;
    };
}) | (Wire.ExecutionPublicResponseDto & {
    outcome: "failure";
}) | (Wire.ExecutionPublicResponseDto & {
    outcome: "requires_approval";
    pendingToolCalls: Wire.ToolCallResponseDto[];
});
export type ExecutionFileOptions = Pick<Wire.ExecutionFilePublicDto, "persistInSession" | "sessionOnly">;
/** Text uses UTF-8. Bytes are encoded as standard base64 without a Node Buffer dependency. */
export declare function executionFile(path: string, content: string | Uint8Array, options?: ExecutionFileOptions): Wire.ExecutionFilePublicDto;
interface WaitContext {
    executionId?: string;
    sessionId?: string;
    worldId?: string;
    userId?: string;
    lastResponse?: Wire.ExecutionPublicResponseDto;
}
export type ExecutionWaitErrorReason = "aborted" | "timeout" | "transport";
/** The local wait ended. A submitted remote execution can still be running. */
export declare class ExecutionWaitError extends Error {
    readonly reason: ExecutionWaitErrorReason;
    readonly name = "ExecutionWaitError";
    readonly executionId?: string;
    readonly sessionId?: string;
    readonly worldId?: string;
    readonly userId?: string;
    readonly lastResponse?: Wire.ExecutionPublicResponseDto;
    readonly status?: number;
    readonly code?: string;
    constructor(reason: ExecutionWaitErrorReason, context: WaitContext, cause: unknown);
}
/** Execution POSTs are submitted once. Local cancellation and deadlines never cancel the remote job. */
export declare function executionResources(api: EndpointFactory, defaults?: ExecutionDefaults): {
    executions: {
        start: import("./endpoint.js").Endpoint<RunInput, Wire.ExecutionPublicResponseDto>;
        get: import("./endpoint.js").Endpoint<{
            executionId: string;
        } & Wire.ExecutionDetailsQueryPublicDto, Wire.ExecutionPublicResponseDto>;
        /** Fetch a known output by its IDs. The returned Response supports streaming, blob(), and arrayBuffer(). */
        download: import("./endpoint.js").Endpoint<{
            executionId: string;
            outputId: string;
        }, Response>;
    };
    run: (input: RunInput, options?: RunOptions) => Promise<RunResult>;
    wait: (input: {
        executionId: string;
    } & Wire.ExecutionDetailsQueryPublicDto, options?: RunOptions) => Promise<RunResult>;
};
export {};
