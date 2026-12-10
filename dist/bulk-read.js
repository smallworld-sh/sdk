/** Define one read operation for a provider that natively supports an exact list of IDs.
 * Invoke read only inside your verified Smallworld webhook handler. lookup must enforce
 * the represented user's access to each row in the selected World and group. */
export function defineBulkRead(options) {
    const max = options.maxIds ?? 8;
    if (!Number.isSafeInteger(max) || max < 1 || max > 64)
        throw new RangeError("maxIds must be between 1 and 64.");
    return {
        definition: {
            name: options.name,
            description: options.description,
            annotations: { readOnlyHint: true },
            inputSchema: {
                type: "object",
                properties: { ids: { type: "array", minItems: 1, maxItems: max, uniqueItems: true, items: { type: "string", minLength: 1, maxLength: 512 } } },
                required: ["ids"],
                additionalProperties: false,
            },
        },
        async read(scope, input) {
            if (!input || typeof input !== "object" || Object.keys(input).length !== 1 || !Object.hasOwn(input, "ids"))
                throw new TypeError("Expected an object with an ids array.");
            const ids = input.ids;
            if (!Array.isArray(ids) ||
                !ids.length ||
                ids.length > max ||
                new Set(ids).size !== ids.length ||
                !ids.every((id) => typeof id === "string" && id.length > 0 && id.length <= 1024 && (id.length <= 512 || [...id].length <= 512)))
                throw new TypeError("ids must contain a bounded list of unique, nonempty string IDs.");
            const requested = Object.freeze([...ids]), wanted = new Set(requested);
            const rows = new Map();
            for (const row of await options.lookup(scope, requested)) {
                const id = options.id(row);
                if (!wanted.has(id) || rows.has(id))
                    throw new Error("Bulk read returned a duplicate or unrequested ID.");
                rows.set(id, row);
            }
            return requested.map((id) => (rows.has(id) ? { id, status: "found", value: options.project(rows.get(id)) } : { id, status: "not_found" }));
        },
    };
}
