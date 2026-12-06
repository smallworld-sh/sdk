import type { KnownApiErrorCode } from "./wire.js";
export interface RequestOptions {
    signal?: AbortSignal;
}
export interface TransportOptions {
    apiKey: string;
    /** A full API base such as https://api.smallworld.sh/api/v1, or its origin. */
    baseUrl?: string | URL;
    fetch?: typeof globalThis.fetch;
    /** Number of extra attempts on a transient GET failure. Defaults to two. */
    maxReadRetries?: number;
}
export declare class SmallworldApiError extends Error {
    readonly status: number;
    readonly code: KnownApiErrorCode | (string & {});
    readonly name = "SmallworldApiError";
    constructor(status: number, code: KnownApiErrorCode | (string & {}), message: string);
}
export declare class SmallworldTransportError extends Error {
    readonly method: string;
    readonly path: string;
    readonly name = "SmallworldTransportError";
    constructor(message: string, method: string, path: string, options?: ErrorOptions);
}
type Method = "GET" | "POST" | "PATCH" | "PUT" | "DELETE";
type Arguments<Input extends object> = keyof Input extends never ? [input?: Record<string, never>, options?: RequestOptions] : {} extends Input ? [input?: Input, options?: RequestOptions] : [input: Input, options?: RequestOptions];
export type Endpoint<Input extends object, Output> = ((...args: Arguments<Input>) => Promise<Output>) & {
    readonly method: Method;
    readonly path: string;
};
interface EndpointSettings<Input extends object> {
    query?: readonly (keyof Input & string)[];
    binary?: boolean;
    jsonBody?: boolean;
}
export interface EndpointFactory {
    define<Input extends object, Output>(method: Method, path: string, options?: EndpointSettings<Input>): Endpoint<Input, Output>;
}
export declare function delay(ms: number, signal?: AbortSignal): Promise<void>;
export declare function endpointFactory(options: TransportOptions): EndpointFactory;
export {};
