export { compactRunResult } from "./agent.js";
import { configurationResources } from "./configuration.js";
import { endpointFactory } from "./endpoint.js";
import { executionResources } from "./execution.js";
import { paginate } from "./pagination.js";
import { runtimeResources } from "./resources.js";
export { SmallworldApiError, SmallworldTransportError } from "./endpoint.js";
export { paginate } from "./pagination.js";
export { executionFile, ExecutionWaitError } from "./execution.js";
/** Create a client on your backend. Every resource shares the same authenticated transport. */
export function createSmallworld(options) {
    const api = endpointFactory(options);
    return { ...runtimeResources(api), ...configurationResources(api), ...executionResources(api, options.wait), paginate };
}
export { defineBulkRead } from "./bulk-read.js";
