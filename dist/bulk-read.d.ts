/** Define one read operation for a provider that natively supports an exact list of IDs.
 * Invoke read only inside your verified Smallworld webhook handler. lookup must enforce
 * the represented user's access to each row in the selected World and group. */
export declare function defineBulkRead<Scope, Row, Value>(options: {
    name: string;
    description: string;
    /** A bound shown in the tool schema and enforced again before lookup. Defaults to eight. */
    maxIds?: number;
    lookup: (scope: Scope, ids: readonly string[]) => Promise<readonly Row[]>;
    id: (row: Row) => string;
    /** Select the response fields here, before records cross the webhook and terminal boundaries. */
    project: (row: Row) => Value;
}): {
    definition: {
        name: string;
        description: string;
        annotations: {
            readOnlyHint: boolean;
        };
        inputSchema: {
            type: string;
            properties: {
                ids: {
                    type: string;
                    minItems: number;
                    maxItems: number;
                    uniqueItems: boolean;
                    items: {
                        type: string;
                        minLength: number;
                        maxLength: number;
                    };
                };
            };
            required: string[];
            additionalProperties: boolean;
        };
    };
    read(scope: Scope, input: unknown): Promise<({
        id: string;
        status: "found";
        value: Value;
    } | {
        id: string;
        status: "not_found";
        value?: undefined;
    })[]>;
};
