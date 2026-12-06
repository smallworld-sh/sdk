import type { RequestOptions } from "./endpoint.js";
export interface Page<Item> {
    items: Item[];
    nextCursor: string | null;
}
type PageResponse<Item> = Page<Item> | {
    users: Page<Item>;
};
type PageArguments = [input?: {
    cursor?: string;
}, options?: RequestOptions];
/** Iterate cursor pages lazily, preserving the selected method's required inputs and filters. */
export declare function paginate<Args extends PageArguments, Item>(list: (...args: Args) => Promise<PageResponse<Item>>, ...args: NoInfer<Args>): AsyncGenerator<Item>;
export {};
