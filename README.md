# @smallworld-sh/sdk

A typed, dependency-free ESM client for Smallworld’s public API. Use it on a server with standard Fetch APIs, including Node, Bun and edge workers. Keep the workspace API key in the server environment.

## Install

```sh
npm install @smallworld-sh/sdk
```

You can also install the compiled package directly from [GitHub Releases](https://github.com/smallworld-sh/sdk/releases). Copy the link to the release asset ending in `.tgz` and pass that URL to `npm install`. Both distribution channels use the same package and import name.

Use Node.js 22 or later, Bun, or an edge worker with standard Fetch APIs. TypeScript consumers need TypeScript 5.4 or newer and Fetch API types in their project. The package is ESM only.

The [TypeScript SDK guide](https://smallworld.sh/docs/guides/typescript-sdk) covers setup, commands, approvals, and files. The [public API reference](https://smallworld.sh/docs) documents every operation.

## Run a command and download its output

Configure a workspace API key and a World ID in your server environment. For local development, set `SMALLWORLD_BASE_URL` to the actual API URL, for example `http://localhost:4000/api/v1`. The client defaults to `https://api.smallworld.sh/api/v1` and also accepts an origin without a path.

```ts
import { createSmallworld, executionFile } from "@smallworld-sh/sdk";

const client = createSmallworld({
  apiKey: process.env.SMALLWORLD_API_KEY!,
  baseUrl: process.env.SMALLWORLD_BASE_URL,
});

const result = await client.run({
  worldId: process.env.SMALLWORLD_WORLD_ID!,
  userId: "listener-42",
  command: "sort /workspace/tracks.txt > /workspace/index.txt && view --as file /workspace/index.txt",
  files: [executionFile("/workspace/tracks.txt", "Window Seat\nHouse Keys\n")],
});

switch (result.outcome) {
  case "success": {
    const file = result.execution.outputFiles?.[0];
    if (!file) throw new Error("The command did not select a file.");
    const download = await client.executions.download({ executionId: result.execution.id, outputId: file.id });
    console.log(await download.text()); // House Keys, then Window Seat
    break;
  }
  case "requires_approval":
    console.log(result.execution.id, result.pendingToolCalls);
    break;
  case "failure":
    console.error(result.execution.status, result.execution.exitCode, result.execution.errorCode, result.execution.stderr);
}
```

Use your application’s authenticated user ID for `userId`. Store `result.session.id` with that user’s conversation and pass it as `sessionId` to subsequent runs. Omitting it starts a new session. Smallworld accepts one active command per session. Your application controls the order of its submissions.

`executionFile(path, bytes)` accepts a `Uint8Array` and handles base64 encoding. Text uses UTF-8. To retain an upload and keep it outside shared mounts, pass `{ persistInSession: true, sessionOnly: true }` as the third argument. A selected output has immutable bytes. Its download method returns a standard authenticated `Response` for streaming, `arrayBuffer()`, `text()` or `blob()`.

## Approve in a later request

When `outcome` is `"requires_approval"`, return the pending calls to your product’s review flow. Store the execution and tool-call IDs. Before applying a person’s decision, verify that the call belongs to the user and that they can decide it. For provider prompts, display the offered choices and submit the selected value with its prompt ID.

```ts
// Run inside the server handler that receives an authorized person's decision.
await client.approvals.approve({ toolCallId });
// For a denial: await client.approvals.deny({ toolCallId });
// For a provider prompt: await client.approvals.respondToProvider({ toolCallId, approvalId, choice });
const next = await client.wait({ executionId });
```

Handle `next.outcome` again. One execution can pause more than once. `run()` retains the user and session creation flags from its first POST. `wait()` reads an existing execution and reports the flags returned by that read.

## Polling and errors

`client.executions.start(input)` returns the initial API response. `client.executions.get({ executionId })` reads a snapshot. `client.run(input, options)` combines the submission and wait. If the POST already completed or paused, it returns immediately. Otherwise the polling interval starts at 200 ms, grows by 1.5× and caps at 1,000 ms.

```ts
const result = await client.wait({ executionId }, { signal: request.signal, timeoutMs: 120_000, polling: { initialIntervalMs: 250, maxIntervalMs: 2_000 } });
```

Set client-wide defaults under `createSmallworld({ apiKey, wait: { timeoutMs, polling } })`. The default local deadline is 60 seconds. Aborting or reaching the deadline stops local waiting. The remote execution may continue. An `ExecutionWaitError` carries the reason and the last known execution and session IDs. Use `wait()` with the execution ID to resume. A lost initial POST response can leave the outcome unknown and the ID unavailable.

HTTP failures throw `SmallworldApiError` with `status`, stable `code` and the server message. Network or invalid-response failures throw `SmallworldTransportError`. A failure while polling retains the underlying error as the wait error’s `cause`. A completed command with a nonzero exit, an interruption, a timeout and legacy failure states return a `"failure"` outcome. Check stderr and the execution’s error code.

Only GETs retry automatically. By default the client makes at most two extra attempts for network failure or HTTP 408, 429, 500, 502, 503 or 504. Set `maxReadRetries: 0` to disable these attempts. A valid Retry-After of up to five seconds is honored. A longer delay returns the HTTP error to the caller. Once you receive a download `Response`, your application owns the stream and can request the file again if that stream breaks. Writes are submitted once, including execution starts and approval decisions. The SDK accepts an injected `fetch` for platform integration or tests.

## Resource methods and pagination

Each named method accepts one object for its path, query and body fields. The SDK handles encoding and authentication. Most operations accept `{ signal }` as a second argument. TypeScript infers the full response, including nullable fields and one-time secrets on creation operations.

```ts
const world = await client.worlds.create({ name: "Tape Index" });
const user = await client.users.create({ userId: "listener-42" });
const tools = await client.tools.list({ worldId: world.id, userId: user.id });

for await (const entry of client.paginate(client.worlds.list, { limit: 25 })) {
  console.log(entry.id, entry.name);
}
```

The async iterator fetches the next page only as needed. Breaking the loop stops it. It also handles the nested members page from `client.paginate(client.groups.get, { groupId })`. Use the resource method directly to store a cursor or return a single page. Fetch normalizes the literal path segments `.` and `..`; the client rejects these IDs in path parameters before sending a request. They can still be passed in a JSON body or query string where the API allows it.

The SDK covers every documented `/api/v1` operation. Use editor autocomplete on the client for Worlds, executions, sessions, the browser, tools and approvals, users and groups, connections, mounts, policies, configuration, integration setup, the app profile and terminal settings. The [public reference](https://smallworld.sh/llms.txt) lists the underlying routes. Use `await client.worlds.list()` for a typed page or import types such as `SmallworldClient`, `RunInput`, `RunResult`, `World`, `ToolCall` and `OutputFile` from the package root.

## Releases and license

The [GitHub repository](https://github.com/smallworld-sh/sdk) contains the JavaScript and TypeScript declarations distributed on npm, along with this guide and the MIT license. Releases use matching `v<VERSION>` tags and include the npm tarball.

Licensed under the [MIT license](LICENSE). Copyright 2026 Timo Mathis Luick.
