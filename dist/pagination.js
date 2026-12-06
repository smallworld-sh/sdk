/** Iterate cursor pages lazily, preserving the selected method's required inputs and filters. */
export async function* paginate(list, ...args) {
    const [input, options] = args;
    let cursor = input?.cursor;
    const seen = new Set();
    while (true) {
        options?.signal?.throwIfAborted();
        if (cursor !== undefined) {
            if (seen.has(cursor))
                throw new Error("Smallworld returned a repeated pagination cursor.");
            seen.add(cursor);
        }
        const next = [...args];
        next[0] = { ...input, ...(cursor === undefined ? {} : { cursor }) };
        const result = await list(...next);
        const page = "items" in result ? result : result.users;
        for (const item of page.items) {
            options?.signal?.throwIfAborted();
            yield item;
        }
        if (page.nextCursor === null)
            return;
        if (typeof page.nextCursor !== "string")
            throw new Error("Smallworld returned an invalid pagination cursor.");
        cursor = page.nextCursor;
    }
}
