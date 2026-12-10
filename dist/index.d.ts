export { compactRunResult } from "./agent.js";
import { configurationResources } from "./configuration.js";
import { type TransportOptions } from "./endpoint.js";
import { executionResources, type ExecutionDefaults } from "./execution.js";
import { paginate } from "./pagination.js";
import { runtimeResources } from "./resources.js";
export { SmallworldApiError, SmallworldTransportError, type RequestOptions, type TransportOptions } from "./endpoint.js";
export { paginate, type Page } from "./pagination.js";
export { executionFile, ExecutionWaitError } from "./execution.js";
export type * from "./execution.js";
export type * from "./resources/models.js";
export type * from "./configuration.js";
export type { KnownApiErrorCode, WorldDetailPublicDto as World, UsersPublicResponseDto as User, GroupPublicDto as Group, SessionPublicResponseDto as Session, ExecutionPublicResponseDto as ExecutionResponse, ExecutionOutputFilePublicDto as OutputFile, FileChangePublicDto as FileChange, ToolCallResponseDto as ToolCall, ToolProviderApproval as ProviderApproval, } from "./wire.js";
export interface SmallworldOptions extends TransportOptions {
    /** Default polling behavior for run() and wait(). Per-call options take precedence. */
    wait?: ExecutionDefaults;
}
export interface SmallworldClient extends ReturnType<typeof runtimeResources>, ReturnType<typeof configurationResources>, ReturnType<typeof executionResources> {
    paginate: typeof paginate;
}
/** Create a client on your backend. Every resource shares the same authenticated transport. */
export declare function createSmallworld(options: SmallworldOptions): SmallworldClient;
export { defineBulkRead } from "./bulk-read.js";
