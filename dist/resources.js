/** Public runtime resources. Inputs combine path parameters, query filters, and JSON body fields. */
export function runtimeResources(api) {
    return {
        worlds: {
            list: api.define("GET", "/worlds"),
            create: api.define("POST", "/worlds"),
            get: api.define("GET", "/worlds/:worldId"),
            update: api.define("PATCH", "/worlds/:worldId"),
            delete: api.define("DELETE", "/worlds/:worldId"),
        },
        integrations: {
            list: api.define("GET", "/integrations"),
            getGroup: api.define("GET", "/groups/:groupId/integrations/:integration"),
            setGroup: api.define("PUT", "/groups/:groupId/integrations/:integration"),
        },
        tools: {
            overview: api.define("GET", "/worlds/:worldId/tools/overview"),
            list: api.define("GET", "/worlds/:worldId/tools"),
        },
        policies: {
            list: api.define("GET", "/tool-policies"),
            listWorld: api.define("GET", "/worlds/:worldId/tool-policies"),
            setWorld: api.define("PUT", "/worlds/:worldId/tool-policies/:integration/:toolName"),
            removeWorld: api.define("DELETE", "/worlds/:worldId/tool-policies/:integration/:toolName"),
            listGroup: api.define("GET", "/groups/:groupId/tool-policies"),
            setGroup: api.define("PUT", "/groups/:groupId/tool-policies/:integration/:toolName"),
            removeGroup: api.define("DELETE", "/groups/:groupId/tool-policies/:integration/:toolName"),
            listUser: api.define("GET", "/users/:userId/tool-policies"),
            setUser: api.define("PUT", "/users/:userId/tool-policies/:integration/:toolName", {
                query: ["groupId"],
            }),
            removeUser: api.define("DELETE", "/users/:userId/tool-policies/:integration/:toolName", { query: ["groupId"] }),
        },
        approvals: {
            list: api.define("GET", "/tool-approvals"),
            approve: api.define("POST", "/tool-approvals/:toolCallId/approve"),
            deny: api.define("POST", "/tool-approvals/:toolCallId/deny"),
            respondToProvider: api.define("POST", "/tool-approvals/:toolCallId/provider/:approvalId"),
        },
        sessions: {
            listExecutions: api.define("GET", "/sessions/:sessionId/executions"),
            listToolCalls: api.define("GET", "/sessions/:sessionId/tool-calls"),
        },
        browser: {
            /** Checks whether Browser is on for the session. Starts no browser. */
            get: api.define("GET", "/sessions/:sessionId/browser"),
            /** Creates a one-time link to the session's live browser. Create it after verifying which user owns the session. */
            createViewerLink: api.define("POST", "/sessions/:sessionId/browser/viewer"),
            /** Forgets the user's saved website sign-ins in the session's group context and revokes viewer links for them. */
            deleteProfile: api.define("DELETE", "/sessions/:sessionId/browser/profile"),
            /** Removes a download from the user's downloads folder in the session's group context. */
            deleteDownload: api.define("DELETE", "/sessions/:sessionId/browser/downloads/:downloadId"),
        },
        groups: {
            create: api.define("POST", "/groups"),
            list: api.define("GET", "/groups"),
            get: api.define("GET", "/groups/:groupId"),
            update: api.define("PATCH", "/groups/:groupId"),
            delete: api.define("DELETE", "/groups/:groupId"),
            /** Moves a user who belongs to at most one group into this group. */
            moveUser: api.define("PUT", "/groups/:groupId/users/:userId"),
            /** Adds this membership while keeping the user's other groups. */
            addUser: api.define("PUT", "/users/:userId/groups/:groupId"),
            removeUser: api.define("DELETE", "/groups/:groupId/users/:userId"),
        },
        users: {
            create: api.define("POST", "/users"),
            get: api.define("GET", "/users/:userId"),
            update: api.define("PATCH", "/users/:userId"),
            delete: api.define("DELETE", "/users/:userId"),
        },
        connections: {
            list: api.define("GET", "/users/:userId/connections"),
            get: api.define("GET", "/users/:userId/connections/:integration"),
            save: api.define("POST", "/users/:userId/connections/:integration", {
                query: ["groupId"],
            }),
            delete: api.define("DELETE", "/users/:userId/connections/:integration"),
            listGroup: api.define("GET", "/groups/:groupId/connections"),
            getGroup: api.define("GET", "/groups/:groupId/connections/:integration"),
            saveGroup: api.define("POST", "/groups/:groupId/connections/:integration"),
            deleteGroup: api.define("DELETE", "/groups/:groupId/connections/:integration"),
        },
        connectSessions: {
            create: api.define("POST", "/users/:userId/connect-sessions"),
            createGroup: api.define("POST", "/groups/:groupId/connect-sessions"),
            get: api.define("GET", "/connect-sessions/:connectSessionId"),
            confirm: api.define("POST", "/connect-sessions/:connectSessionId/confirm"),
        },
        mounts: {
            create: api.define("POST", "/mounts"),
            list: api.define("GET", "/mounts"),
            get: api.define("GET", "/mounts/:mountId"),
            update: api.define("PATCH", "/mounts/:mountId"),
            delete: api.define("DELETE", "/mounts/:mountId"),
            listFiles: api.define("GET", "/mounts/:mountId/files"),
            readFile: api.define("GET", "/mounts/:mountId/files/content"),
            writeFile: api.define("PUT", "/mounts/:mountId/files/content", { query: ["path"] }),
            createFolder: api.define("POST", "/mounts/:mountId/folders", { query: ["path"] }),
            deletePath: api.define("DELETE", "/mounts/:mountId/files", { query: ["path"] }),
            listUser: api.define("GET", "/users/:userId/mounts"),
        },
    };
}
