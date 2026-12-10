export interface AppProfilePublicDto {
    name: string | null;
    logoUrl: string | null;
    logoStatus: "ok" | "unreachable" | null;
    logoCheckedAt: string | null;
    logoError: string | null;
    logoPreviewUrl: string | null;
    homepageUrl: string | null;
    clientName: string;
    configured: boolean;
}
export interface BrowserPublicViewerRequestDto {
    ttlSeconds?: number;
}
export interface BrowserPublicViewerResponseDto {
    url: string;
    expiresAt: string;
}
export interface CapabilityPublicDto {
    key: IntegrationCapabilityKey;
    title: string;
    description: string;
    command: string;
    enabled: boolean;
}
export interface CapabilityUpdatePublicDto {
    key: IntegrationCapabilityKey;
    enabled: boolean;
}
export interface CheckCustomIntegrationSettingsPublicDto {
    key?: unknown;
    endpointUrl?: unknown;
    headers?: unknown;
}
export interface CommandOverviewItemPublicDto {
    integration: string;
    command: string;
    signature: string;
    description: string;
    /** The full tool argument schema. Present when includeSchemas is true. */
    inputSchema?: Record<string, unknown>;
    /** The provider's declared output schema, when known and requested. For MCP it describes structuredContent before Smallworld formats the result. */
    outputSchema?: Record<string, unknown>;
}
export interface CommandOverviewPublicDto {
    items: CommandOverviewItemPublicDto[];
}
export interface CommandOverviewQueryPublicDto extends ToolsQueryPublicDto {
    /** Request full schemas for the ranked tools. Defaults to false. */
    includeSchemas?: unknown;
}
export interface ConfigurationToolPolicyPublicDto {
    integration: string;
    toolName: string;
    policy: IntegrationOverridePolicy;
    effectivePolicy: IntegrationPolicy;
    source: IntegrationToolPolicySource;
}
export interface ConfigurationToolPublicDto {
    toolName: string;
    title: string;
    description: string;
    inputSchema?: Record<string, unknown>;
    mode: IntegrationToolMode;
    source: IntegrationToolCatalogSource;
    available: boolean;
    availabilityReason: string | null;
}
export interface ConfirmConnectSessionPublicDto {
    userId?: unknown;
    groupId?: unknown;
}
/**
 * A user's item is the connection their calls use: their own, or their group's where they have none of their own.
 * A group's own item has no user.
 */
export interface ConnectionPublicDto {
    integration: string;
    /** The represented user; null for a group's own connection. */
    userId: string | null;
    /** The group that owns the connection; null for a user's own connection. */
    groupId: string | null;
    /** Whose account it is. Null when not connected. */
    source: ConnectionSourcePublicDto | null;
    /** True when the user's own connection hides their group's connection to the same integration. */
    overridesGroup: boolean;
    authScheme: IntegrationAuthSchemePublicDto;
    status: ConnectionStatusPublicDto;
    accountId: string | null;
    accountName: string | null;
    workspaceId: string | null;
    connectedAt: string | null;
    updatedAt: string | null;
    /** Why the connection needs the user to connect again. */
    error: string | null;
}
/** personal: the user's own account. group: the account the user's group connected. */
export type ConnectionSourcePublicDto = "personal" | "group";
export interface ConnectionsPublicCollectionDto {
    items: ConnectionPublicDto[];
}
export type ConnectionStatusPublicDto = "connected" | "needs_reauth" | "not_connected";
export interface ConnectSessionErrorPublicDto {
    code: string;
    message: string;
}
/** A session connects one represented user or one group: exactly one of `userId` and `groupId` is set. */
export interface ConnectSessionPublicDto {
    id: string;
    integration: string;
    userId: string | null;
    groupId: string | null;
    status: ConnectSessionStatusPublicDto;
    requireConfirmation: boolean;
    redirectUrl: string | null;
    /** Send the end user's browser here. Returned only when the session is created. */
    connectUrl?: string;
    error: ConnectSessionErrorPublicDto | null;
    connection: ConnectionPublicDto | null;
    expiresAt: string;
    createdAt: string;
    updatedAt: string;
    completedAt: string | null;
}
export type ConnectSessionStatusPublicDto = "pending" | "awaiting_confirmation" | "completed" | "failed" | "expired" | "cancelled";
export interface CreateConnectSessionPublicDto {
    integration?: unknown;
    redirectUrl?: unknown;
    requireConfirmation?: unknown;
}
export interface CreateCustomIntegrationPublicDto extends CustomIntegrationDefinitionPublicDto {
    draftToken?: string;
}
/** Includes the signing secret generated and shown during setup. */
export interface CreatedToolHook extends ToolHook {
    signingSecret: string;
}
export type CreatedToolHookDto = CreatedToolHook;
export interface CreateGroupPublicDto {
    groupId?: unknown;
    /** Accepted as an alias of `groupId`. */
    id?: unknown;
    name?: unknown;
}
export interface CreateMcpIntegrationPublicDto {
    id?: string;
    key: string;
    name: string;
    description?: string;
    url: string;
    authMode: McpIntegrationAuthMode;
    scopes?: string[] | null;
    apiKeyHeader?: string | null;
    oauthApp?: McpOAuthAppPublicDto;
    authorizationServerUrl?: string;
    worldIds?: string[];
    saveAsDraft?: boolean;
    defaultPolicy?: "ask" | "allow" | "deny";
}
export type CreateMountPublicDto = Record<string, unknown>;
export interface CreateToolHookPublicDto extends TestToolHookDraftPublicDto {
    verificationToken: string;
}
export interface CreateUserPublicDto {
    userId?: string;
    /** Accepted as an alias of `userId`. */
    id?: string;
    email?: string | null;
    /** Moves the user into this group, also an existing user; null removes them from every group. Refused for a user in several groups. */
    groupId?: string | null;
    /** Replaces all of the user's groups; an empty list removes them from every group. Not together with `groupId`. */
    groupIds?: string[];
}
export interface CreateWorldPublicDto {
    name: string;
    description?: string | null;
    iconSeed?: string | null;
}
export interface CredentialFieldPublicDto {
    name: string;
    label: string;
    description: string;
    secret: boolean;
    pattern: string | null;
    maxLength: number;
}
export interface CredentialInstructionsPublicDto {
    text: string;
    /** Null when the integration has no page for getting credentials, as for MCP servers added by URL. */
    url: string | null;
}
export interface CustomIntegrationCommandDto {
    name: string;
    command: string;
    mode: IntegrationToolMode;
}
export interface CustomIntegrationDefinitionPublicDto {
    key: string;
    name: string;
    description?: string;
    endpointUrl: string;
    timeoutMs?: number;
    headers?: Record<string, string>;
    tools: unknown[];
    worldIds?: string[];
}
export interface CustomIntegrationDraftCredentialsDto {
    draftToken: string;
    signingSecret: string;
    userId: string;
}
export interface CustomIntegrationDraftTestResultDto {
    stdout: string;
    stderr: string;
    /** Whether stdout or stderr was cut at the terminal's returned output limit. */
    truncated: boolean;
    exitCode: number;
    durationMs: number;
    calls: CustomIntegrationTestResultDto[];
}
export interface CustomIntegrationDto {
    key: string;
    name: string;
    description: string;
    endpointUrl: string;
    timeoutMs: number;
    headerNames: string[];
    enabled: boolean;
    tools: Record<string, unknown>[];
    commands: CustomIntegrationCommandDto[];
    createdAt: string;
    updatedAt: string;
    /** Present once, in the response that created the integration. */
    signingSecret?: string;
}
export interface CustomIntegrationListDto {
    items: CustomIntegrationDto[];
}
export interface CustomIntegrationSecretDto {
    signingSecret: string;
}
/** Each checked setup field's problem, or null when it can be saved. */
export interface CustomIntegrationSettingsCheckDto {
    key: string | null;
    endpointUrl: string | null;
    headers: string | null;
}
export interface CustomIntegrationTestResultDto {
    outcome: "succeeded" | "failed" | "unknown";
    durationMs: number;
    request: {
        url: string;
        headers: Record<string, string>;
        body: string;
    };
    response: {
        status: number;
        contentType: string | null;
        body: string;
    } | null;
    output: unknown;
    error: {
        code: string;
        message: string;
    } | null;
}
export interface CustomIntegrationToolCheckDto {
    index: number;
    name: string | null;
    command: string | null;
    mode: IntegrationToolMode;
    error: string | null;
}
export interface CustomIntegrationToolsCheckDto {
    valid: boolean;
    error: string | null;
    tools: CustomIntegrationToolCheckDto[];
}
export interface DeleteConnectionPublicResponseDto {
    deleted: true;
}
export interface DeleteGroupPublicResponseDto {
    deleted: true;
}
export interface DeleteMountPublicResponseDto {
    deleted: true;
}
export interface DeleteUserPublicResponseDto {
    deleted: true;
}
export interface DeleteWorldPublicDto {
    deleted: true;
}
export interface DetectMcpIntegrationPublicDto {
    url: string;
}
export interface DetectMcpOAuthPublicDto extends DetectMcpIntegrationPublicDto {
    authorizationServerUrl?: string;
}
export interface ExecutionDetailsQueryPublicDto {
    toolCallDetails?: ToolCallDetails;
}
/** Written before the command runs, replacing any file at `path`. */
export type ExecutionFilePublicDto = {
    path: string;
    content: string;
    /** Defaults to `utf8`; `base64` carries arbitrary bytes. */
    encoding?: SnapshotEncoding;
    /** Whether the file stays in the session afterwards. Defaults to `false`. */
    persistInSession?: boolean;
    /** Reject the execution before uploading if this path overlaps a mount. Defaults to `false`. */
    sessionOnly?: boolean;
};
export type ExecutionOutputFileDomain = Omit<TerminalOutputFile, "bytes"> & {
    id: string;
};
/** An immutable file explicitly selected by the command, with an API-key-authenticated download path. */
export type ExecutionOutputFilePublicDto = ExecutionOutputFileDomain & {
    contentPath: string;
};
export type ExecutionPublicResponseDto = {
    toolCalls: (ToolCallResponseDto & {
        detailsOmitted?: true;
    })[];
    user: UsersPublicResponseDto;
    session: SessionPublicResponseDto;
    created: {
        user: boolean;
        session: boolean;
    };
    execution: {
        id: string;
        sessionId: string;
        command: string;
        status: ExecutionPublicStatus;
        stdout: string | null;
        stderr: string | null;
        /** Whether stdout or stderr was cut at the returned output limit. */
        truncated: boolean;
        exitCode: number | null;
        /** The stable code of a failure the platform settled, such as `execution_result_not_saved`. */
        errorCode: string | null;
        /** Changes selected by the request's `fileChanges`; null while running, when none were captured, or for `none`. */
        fileChanges: FileChangePublicDto[] | null;
        /** What happened to each mount the command changed: saved or discarded with the reason; null when it changed none. */
        mountChanges: MountChangePublicDto[] | null;
        /** Files selected with view; null when output is unavailable or has not been captured. */
        outputFiles: ExecutionOutputFilePublicDto[] | null;
        /**
         * Whether this execution has started at least one Browser tool call. A call that waits for an approval, was denied,
         * expired, or was cut off by its session closing does not count; any other started call counts even when it failed.
         * It says nothing about whether a browser runs.
         */
        browser: boolean;
        createdAt: string;
        completedAt: string | null;
    };
};
export type ExecutionPublicStatus = "requires_approval" | "running" | "completed" | "denied" | "expired" | "interrupted" | "timed_out";
/** Which file changes an execution returns: every change under /workspace, only uploaded paths, or none. */
export type FileChangeMode = "all" | "uploaded" | "none";
/** A file the command created, modified, or deleted. `uploaded` is true for paths uploaded in the same request. */
export type FileChangePublicDto = {
    path: string;
    operation: "created" | "modified";
    uploaded: boolean;
    encoding: SnapshotEncoding;
    content: string;
} | {
    path: string;
    operation: "deleted";
    uploaded: boolean;
};
export type GroupConnectionPublicDto = ConnectionPublicDto;
export type GroupConnectSessionPublicDto = ConnectSessionPublicDto;
export interface GroupDetailPublicDto extends GroupPublicDto {
    users: GroupMembersPublicCollectionDto;
}
export interface GroupIntegrationPublicDto {
    integration: string;
    enabled: boolean;
}
export interface GroupMembersPublicCollectionDto {
    items: UsersPublicResponseDto[];
    nextCursor: string | null;
}
/** A group of represented users. Its members use its connections where they have none of their own. */
export interface GroupPublicDto {
    /** Your ID for the group. It never changes. */
    id: string;
    name: string | null;
    /** True for the dashboard's Playground Group, whose name and membership are fixed and which can't be deleted. */
    system: boolean;
    memberCount: number;
    createdAt: string;
    updatedAt: string;
}
export interface GroupsPublicCollectionDto {
    items: GroupPublicDto[];
    nextCursor: string | null;
}
export type GroupToolPolicyPublicDto = ToolPolicyPublicDto;
/** How end users get access: `none` is a built-in integration with nothing to connect. */
export type IntegrationAccessScheme = IntegrationAuthScheme | "none";
export type IntegrationAuthScheme = "oauth2" | "api_key";
/** `none` is a built-in integration: available to every user without a connection. */
export type IntegrationAuthSchemePublicDto = "oauth2" | "api_key" | "none";
/** Terminal runtimes a built-in integration can turn on or off. */
export type IntegrationCapabilityKey = "python" | "javascript";
export interface IntegrationConfigurationPublicDto {
    integration: string;
    name: string;
    description: string;
    enabled: boolean;
    configured?: boolean;
    hasBeenActivated?: boolean;
    kind: IntegrationKind;
    removable: boolean;
    authScheme: IntegrationAccessScheme;
    authSchemes: IntegrationAccessScheme[];
    worldIds: string[];
    tools: ConfigurationToolPublicDto[];
    defaultPolicies: ToolDefaultPublicDto[];
    capabilities?: CapabilityPublicDto[];
    setupStatus?: McpIntegrationSetupStatus;
    setupMessage: string | null;
    requiresSetup?: boolean;
    toolAvailabilityNote: string | null;
}
export interface IntegrationConfigurationsPublicCollectionDto {
    items: IntegrationConfigurationPublicDto[];
}
export type IntegrationGate = "inherit" | "enabled" | "disabled";
/**
 * `builtin` integrations run inside Smallworld and need no end-user connection; `custom` ones are an
 * owner's own tools, called at the owner's endpoint; `mcp` ones are remote MCP servers an owner added by URL.
 */
export type IntegrationKind = "connected" | "builtin" | "custom" | "mcp";
export type IntegrationOverridePolicy = "inherit" | IntegrationPolicy;
export type IntegrationPolicy = "allow" | "ask" | "deny";
export interface IntegrationPublicDto {
    key: string;
    name: string;
    description: string;
    authScheme: IntegrationAuthSchemePublicDto;
    /** Disabled integrations cannot be connected until the workspace adds them. */
    enabled: boolean;
    /** Fields to collect for `api_key` integrations; empty for OAuth integrations. */
    credentialFields: CredentialFieldPublicDto[];
    credentialInstructions: CredentialInstructionsPublicDto | null;
}
export interface IntegrationsPublicCollectionDto {
    items: IntegrationPublicDto[];
}
export type IntegrationToolCatalogSource = "documented" | "discovered";
/** From a provider's catalog or MCP tool annotations: `readOnlyHint` is read, `destructiveHint` destructive, and other annotated tools write. */
export type IntegrationToolMode = "read" | "write" | "destructive" | "unknown";
/**
 * Where a tool's effective policy comes from. `workspace_hidden` locks the tool on World, group, and user pages, `group_hidden`
 * on a member's page for the group's sessions; `disabled` means the integration is off for the workspace or the group.
 */
export type IntegrationToolPolicySource = "integration_default" | "world_override" | "group_override" | "user_override" | "workspace_hidden" | "group_hidden" | "disabled";
/** How represented users reach an owner-added MCP server: nothing to connect, OAuth sign-in, or their own API key. */
export type McpIntegrationAuthMode = "none" | "oauth2" | "api_key";
export type McpIntegrationClientRegistration = "metadata_document" | "dynamic" | "owner_app";
export interface McpIntegrationDto {
    id: string;
    key: string;
    name: string;
    description: string;
    url: string;
    authMode: McpIntegrationAuthMode;
    authorizationServerUrl: string | null;
    oauthAppRequired: boolean;
    /** Null requests the scopes the server advertises. */
    scopes: string[] | null;
    /** Null sends `Authorization: Bearer <key>`. */
    apiKeyHeader: string | null;
    redirectUri: string | null;
    enabled: boolean;
    setupStatus: McpIntegrationSetupStatus;
    setupMessage: string | null;
    toolChanges: McpIntegrationToolChangesDto;
    createdAt: string;
    updatedAt: string;
}
export interface McpIntegrationListDto {
    items: McpIntegrationDto[];
}
export interface McpIntegrationSetupDto {
    clientSecretRequired?: boolean;
    status: McpIntegrationSetupStatus;
    message: string;
    registration: McpIntegrationClientRegistration | null;
}
/** How an MCP server's OAuth sign-in gets its client: a client ID metadata document, dynamic registration, or the owner's own app. */
export type McpIntegrationSetupStatus = "ready" | "unverified" | "needs_setup" | "credentials_required" | "provider_restricted" | "verification_failed";
export interface McpIntegrationToolChangesDto {
    added: string[];
    changed: string[];
    removed: string[];
}
export interface McpOAuthAppPublicDto {
    clientId: string;
    clientSecret?: string;
}
export interface McpRegistrySearchDto {
    items: McpRegistryServerDto[];
    nextCursor: string | null;
}
export interface McpRegistryServerDto {
    name: string;
    /** True only for a canonical identity and endpoint verified against vendor documentation. */
    isOfficial: boolean;
    title: string | null;
    description: string;
    url: string;
    iconUrl: string | null;
    requiredHeaders: {
        name: string;
        secret: boolean;
    }[];
}
export interface McpServerDetectedToolDto {
    name: string;
    description: string;
}
export interface McpServerDetectionDto {
    url: string;
    authMode: McpIntegrationAuthMode;
    serverName: string | null;
    oauth: McpServerOAuthDto | null;
    toolNames: string[];
    tools: McpServerDetectedToolDto[];
    integrationId: string;
    redirectUri: string;
}
export interface McpServerOAuthDto {
    registration: McpIntegrationClientRegistration;
    scopes: string[];
    issuer: string | null;
    clientSecretRequired: boolean;
}
/** One change to a mount: its operation and paths, without content (decision 66). */
export type MountChangeEntryPublicDto = {
    operation: string;
    kind: string;
    path?: string;
    from?: string;
    to?: string;
    files?: number;
    replaces?: boolean;
};
export type MountChangePublicDto = {
    mountId: string;
    path: string;
    outcome: "saved" | "discarded";
    reason: string | null;
    /** The check's tool call, whose arguments hold the diffs; null when no check ran. */
    toolCallId: string | null;
    changes: MountChangeEntryPublicDto[];
};
export interface MountFileContentPublicDto extends MountFilePublicDto {
    content: string;
    encoding: string;
}
export interface MountFilePublicDto {
    /** Inside the mount, starting with a slash. */
    path: string;
    type: string;
    size: number;
    /** SHA-256 of the content; empty for folders. */
    hash: string;
    modifiedAt: string;
}
export interface MountFilesPublicDto {
    items: MountFilePublicDto[];
}
export interface MountPathQueryPublicDto {
    path?: string;
}
export interface MountPublicDto {
    id: string;
    path: string;
    scope: string;
    /** The group's ID in the builder's system, for group mounts. */
    groupId: string | null;
    /** The user's ID in the builder's system, for user mounts. */
    userId: string | null;
    description: string | null;
    settings: MountSettingsPublicDto;
    fileCount: number;
    totalBytes: number;
    createdAt: string;
    updatedAt: string;
}
/** The five change settings; reads are always allowed. */
export interface MountSettingsPublicDto {
    create: string;
    update: string;
    delete: string;
    move: string;
    rename: string;
}
export interface MountsPublicCollectionDto {
    items: MountPublicDto[];
    nextCursor: string | null;
}
export interface MountsQueryPublicDto extends PublicPaginationQueryDto {
    scope?: string;
    groupId?: string;
    userId?: string;
}
export interface MountWritePublicDto {
    status: string;
    entry: MountFilePublicDto;
}
export interface OAuthAppPublicDto {
    integration: string;
    clientId: string | null;
    hasClientSecret: boolean;
    redirectUri: string;
    scopes: string[];
    requiresCredentials: boolean;
    clientSecretRequired?: boolean;
    configured: boolean;
    status: "not_configured" | "configured";
}
export interface PublicPaginationQueryDto {
    cursor?: string;
    limit?: string;
}
export interface RenameCustomIntegrationPublicDto {
    key: string;
}
export interface RenameMcpIntegrationPublicDto {
    key: string;
}
export type RequestExecutionPublicDto = {
    userId?: string;
    sessionId?: string;
    /** Your ID for the group a new session acts for. Required when the user belongs to several groups; an existing session must act for it. */
    groupId?: string;
    command: string;
    /** Forwarded with the execution's custom integration tool calls; never shown to the agent or stored. */
    context?: Record<string, unknown>;
    files?: ExecutionFilePublicDto[];
    /** Which file changes the result returns. Defaults to `all`. */
    fileChanges?: FileChangeMode;
    /**
     * Seconds the request is held for the command to finish or need an approval, 0 to 30. Defaults to 30; after that the
     * answer says `running`. Send less to get the execution's ID while the command still runs.
     */
    wait?: number;
};
export interface SaveConnectionPublicDto {
    credentials?: unknown;
}
/** `enabled: false` turns the integration off for the group's sessions; `true` follows the workspace and the World again. */
export interface SaveGroupIntegrationPublicDto {
    enabled?: unknown;
}
export interface SaveToolDefaultPublicDto {
    policy: IntegrationPolicy;
}
export interface SaveToolPolicyPublicDto {
    policy?: unknown;
}
export interface SaveWorldCapabilityPublicDto {
    enabled: boolean;
}
export interface SaveWorldIntegrationPublicDto {
    enabled: boolean;
}
/** Why a session accepts no further commands: the user left its group, or the group was deleted. */
export type SessionClosedReason = "group_membership_removed" | "group_deleted";
export type SessionExecutionPagePublicDto = {
    items: SessionExecutionPublicDto[];
    nextCursor: string | null;
};
/** An execution in a session's history. stdout and stderr are null while it runs and cut at 16 KB; GET /executions/:executionId has the full values. */
export type SessionExecutionPublicDto = {
    id: string;
    sessionId: string;
    command: string;
    status: ExecutionPublicStatus;
    exitCode: number | null;
    stdout: string | null;
    stdoutTruncated: boolean;
    stderr: string | null;
    stderrTruncated: boolean;
    errorCode: string | null;
    createdAt: string;
    completedAt: string | null;
};
export type SessionPublicResponseDto = {
    id: string;
    worldId: string;
    userId: string;
    /** Your ID for the group the session acts for; null in a groupless session. It stays after the group is deleted. */
    groupId: string | null;
    /** `closed` once the user left the session's group or the group was deleted. A closed session runs no further commands. */
    status: SessionStatus;
    closedReason: SessionClosedReason | null;
    stateVersion: number;
    createdAt: string;
    updatedAt: string;
};
export type SessionStatus = "idle" | "running" | "closed";
export type SessionToolCallPagePublicDto = {
    items: SessionToolCallPublicDto[];
    nextCursor: string | null;
};
/** A tool call in a session's history. Arguments and results longer than 16 KB of JSON are their JSON text, cut. */
export type SessionToolCallPublicDto = Omit<ToolCallResponseDto, "arguments"> & {
    arguments: Record<string, unknown> | string;
    argumentsTruncated: boolean;
    resultTruncated: boolean;
};
export type SnapshotEncoding = "utf8" | "base64";
/** Runtimes the user's terminal has in the World. Each is a terminal command when true. */
export interface TerminalCapabilitiesPublicDto {
    /** `python3` runs Python 3 with the standard library. */
    python: boolean;
    /** `js-exec` runs JavaScript and TypeScript, and can call these tools as `await tools.<integration>.<tool>()`; a denied call rejects. */
    javascript: boolean;
}
/** Immutable bytes selected by `view`, independent of the workspace's file changes. */
export type TerminalOutputFile = {
    kind: "image" | "download";
    filename: string;
    mimeType: string;
    sizeBytes: number;
    source: {
        path: string;
        page?: number;
    };
    width?: number;
    height?: number;
    bytes: Uint8Array;
};
export interface TerminalSettingsPublicDto {
    activeTimeLimitSeconds: number;
    approvalTimeoutSeconds: number;
}
export interface TestCustomIntegrationDraftPublicDto extends Omit<CustomIntegrationDefinitionPublicDto, "worldIds"> {
    draftToken: string;
    command: string;
}
export interface TestCustomIntegrationPublicDto {
    toolName: string;
    arguments?: Record<string, unknown>;
}
export interface TestToolHookDraftPublicDto {
    providerKey: string | null;
    url: string;
    timeoutSeconds?: number;
    draftToken: string;
}
export interface ToolCall {
    id: string;
    sessionId: string;
    commandId: string;
    /** The represented user's ID from your application. */
    userId: string;
    worldId: string;
    providerKey: string;
    toolName: string;
    /** The integration's name when the call was made; null for calls recorded before it was kept. */
    integrationName: string | null;
    /** The connected account's name when the call was made; null without a connection. */
    account: string | null;
    /** Whose connection the call used: the user's own, their group's, or none for a tool without one. Null for calls recorded before it was kept. */
    connectionSource: ToolCallConnectionSource | null;
    /** The user's group when the call was made, kept after the group is renamed or deleted. */
    group: ToolCallGroup | null;
    /** The tool's description when the call was made; null for calls recorded before it was kept. */
    toolDescription: string | null;
    /** Read-only, Writes, or Destructive, from the tool's annotations; null for calls recorded before it was kept. */
    toolLabel: IntegrationToolMode | null;
    arguments: Record<string, unknown>;
    status: ToolCallStatus;
    providerApproval?: ToolProviderApproval | null;
    result: unknown;
    error: string | null;
    /** The failure's stable code, such as a custom integration's own error code. Null otherwise. */
    errorCode: string | null;
    /** Why the tool call hooks decided as they did: the reasons that denied the call or asked for approval. */
    reason: string | null;
    /** Each tool call hook's answer, in the order global, integration. Empty when no hook was called. */
    hooks: ToolCallHook[];
    createdAt: string;
    expiresAt: string;
    completedAt: string | null;
    /** Measured execution duration excluding human approval waits; null when unavailable. */
    executionMs?: number | null;
    /** Time spent waiting for human approval; null when unavailable. */
    approvalWaitMs?: number | null;
    decidedAt: string | null;
}
export type ToolCallCollectionDto = {
    items: ToolCallResponseDto[];
};
export type ToolCallConnectionSource = "personal" | "group" | "none";
export type ToolCallDetails = "full" | "summary";
export interface ToolCallGroup {
    /** The group's ID in your application. */
    id: string;
    name: string | null;
}
/** One hook's answer for a tool call. */
export interface ToolCallHook {
    scope: ToolHookScope;
    /** Null when the hook failed. */
    status: ToolHookAnswerStatus | null;
    /** The hook's own reason, or for a failure, what went wrong. */
    reason: string | null;
    durationMs: number;
    failure: ToolHookFailure | null;
}
export type ToolCallQueryDto = {
    sessionId?: string;
    executionId?: string;
    pendingOnly?: string;
};
export type ToolCallResponseDto = Omit<ToolCall, "commandId" | "providerKey"> & {
    executionId: string;
    integration: string;
};
export type ToolCallStatus = "pending" | "approved" | "running" | "completed" | "denied" | "expired" | "interrupted" | "failed" | "unknown";
export interface ToolDefaultPublicDto {
    integration: string;
    toolName: string;
    policy: IntegrationPolicy;
}
export interface ToolDefaultUpdatePublicDto {
    toolName: string;
    policy: IntegrationPolicy;
}
/** An HTTPS endpoint Smallworld calls before a tool call runs: for every tool call, or for one integration's. */
export interface ToolHook {
    id: string;
    scope: ToolHookScope;
    /** The integration whose tool calls the hook checks; null for a global hook. `mounts` checks mount changes. */
    providerKey: string | null;
    /** With provider key `mounts`: the one mount the hook checks; null for every mount. */
    mountId: string | null;
    /** That mount's path; null otherwise. */
    mountPath: string | null;
    /** The integration's name; null for a global hook. */
    integrationName: string | null;
    /** Whether the integration is switched on; null for a global hook. A switched-off integration keeps its hooks. */
    integrationEnabled: boolean | null;
    url: string;
    timeoutSeconds: number;
    createdAt: string;
    updatedAt: string;
}
export type ToolHookAnswerStatus = "allow" | "ask" | "deny";
/** A signing secret available before the hook is persisted. Drafts expire after 24 hours. */
export interface ToolHookDraft {
    draftToken: string;
    signingSecret: string;
}
export type ToolHookDraftDto = ToolHookDraft;
/** Only a 2xx response with a valid allow, ask, or deny answer issues a verification token. */
export interface ToolHookDraftTestResult extends ToolHookTestResult {
    verificationToken: string | null;
}
export type ToolHookDraftTestResultDto = ToolHookDraftTestResult;
export type ToolHookDto = ToolHook;
/** Why a hook gave no valid answer. Any failure denies the call. */
export type ToolHookFailure = "timeout" | "unreachable" | "http_status" | "invalid_response";
export interface ToolHookListDto {
    items: ToolHookDto[];
}
/** Whether a hook checks all tool calls or only the call's integration. */
export type ToolHookScope = "global" | "integration";
export interface ToolHookSecretDto {
    signingSecret: string;
}
/** A sample request sent from the dashboard. No tool call is recorded. */
export interface ToolHookTestResult {
    durationMs: number;
    request: {
        url: string;
        headers: Record<string, string>;
        body: string;
    };
    response: {
        status: number;
        contentType: string | null;
        body: string;
    } | null;
    /** The parsed answer; null when the hook gave no valid answer. */
    answer: {
        status: ToolHookAnswerStatus;
        reason: string | null;
    } | null;
    failure: ToolHookFailure | null;
    /** What went wrong, for a failure. */
    message: string | null;
}
export type ToolHookTestResultDto = ToolHookTestResult;
export interface ToolPoliciesPublicCollectionDto {
    items: ToolPolicyPublicDto[];
}
export type ToolPolicyOverridePublicDto = ToolPolicyValuePublicDto | "inherit";
/** One tool's policy at one level: the workspace, a World, a group, or a represented user. */
export interface ToolPolicyPublicDto {
    integration: string;
    toolName: string;
    /** The setting at this level. The workspace level always has one; World and user levels list only their overrides. */
    policy: ToolPolicyOverridePublicDto;
    /** The policy a call resolves to at this level. */
    effectivePolicy: ToolPolicyValuePublicDto;
    source: ToolPolicySourcePublicDto;
    /** On a user's overrides: the Worlds that hide the tool, where the override doesn't apply. */
    hiddenInWorlds?: WorldReferencePublicDto[];
}
/**
 * Where effectivePolicy comes from. workspace_hidden is a ceiling: no World, group, or user override can show the tool. group_override
 * and group_hidden come from the group the session acts for and replace the user's own override. disabled means the integration is off.
 */
export type ToolPolicySourcePublicDto = "integration_default" | "world_override" | "group_override" | "user_override" | "workspace_hidden" | "group_hidden" | "disabled";
/** allow runs without asking, ask waits for an approval, deny hides the tool from agents. inherit means no override at this level. */
export type ToolPolicyValuePublicDto = "allow" | "ask" | "deny";
/** The provider's current question, bound to one round of one tool call. */
export interface ToolProviderApproval {
    id: string;
    message: string;
    question: string;
    choices: {
        value: string;
        label: string;
    }[];
}
/** A tool the user's terminal can run in the World, as `<command> --json '<input>'`. */
export interface ToolPublicDto {
    integration: string;
    /** The integration's own tool name, as reported in tool calls. */
    toolName: string;
    /** The terminal command that runs the tool, for example `github list-issues`. */
    command: string;
    description: string;
    /** JSON Schema of the tool's input, as `<command> --schema` prints it. */
    inputSchema: Record<string, unknown>;
}
export interface ToolsMountPublicDto {
    id: string;
    path: string;
    description: string | null;
    /** How each kind of change is handled: allow, ask, or deny. */
    settings: {
        create: string;
        update: string;
        delete: string;
        move: string;
        rename: string;
    };
}
export interface ToolsPublicCollectionDto {
    items: ToolPublicDto[];
    capabilities: TerminalCapabilitiesPublicDto;
    /** The folders mounted into the user's terminal; reads are always allowed. */
    mounts: ToolsMountPublicDto[];
}
export interface ToolsQueryPublicDto {
    userId?: unknown;
    /** Which of the user's groups the tools are resolved for; required when they belong to several. */
    groupId?: unknown;
    [parameter: string]: unknown;
}
export interface UpdateAppProfilePublicDto {
    name: string;
    logoUrl?: string | null;
    homepageUrl?: string | null;
}
export interface UpdateCapabilitiesPublicDto {
    capabilities: CapabilityUpdatePublicDto[];
}
export interface UpdateCustomIntegrationPublicDto {
    name?: string;
    description?: string;
    endpointUrl?: string;
    timeoutMs?: number;
    headers?: Record<string, string>;
    tools?: unknown[];
}
export interface UpdateGroupPublicDto {
    name?: unknown;
}
export interface UpdateIntegrationConfigurationPublicDto {
    enabled?: boolean;
    authScheme?: IntegrationAuthScheme;
    worldIds?: string[];
    toolPolicies?: ToolDefaultUpdatePublicDto[];
}
export interface UpdateMcpIntegrationPublicDto {
    name?: string;
    description?: string;
    scopes?: string[] | null;
    authorizationServerUrl?: string | null;
}
export type UpdateMountPublicDto = Record<string, unknown>;
export interface UpdateOAuthAppPublicDto extends UpdateIntegrationConfigurationPublicDto {
    clientId?: string;
    clientSecret?: string;
}
export interface UpdateTerminalSettingsPublicDto {
    activeTimeLimitSeconds?: number;
    approvalTimeoutSeconds?: number;
}
export interface UpdateToolHookPublicDto {
    url?: string;
    timeoutSeconds?: number;
}
export interface UpdateUserPublicDto {
    email?: string | null;
}
export interface UpdateWorldPublicDto {
    name?: string;
    description?: string | null;
    iconSeed?: string | null;
}
export interface UserMountPublicDto extends MountPublicDto {
    /** False when a broader mount takes the same path for this user. */
    active: boolean;
    /** The mount that wins the path when this one is inactive. */
    shadowedBy: string | null;
}
export interface UserMountsPublicDto {
    items: UserMountPublicDto[];
}
export interface UsersPublicResponseDto {
    id: string;
    email: string | null;
    /** Your IDs for the groups the user belongs to now, in order; empty when they belong to none. */
    groupIds: string[];
    createdAt: string;
    updatedAt: string;
}
export interface ValidateCustomIntegrationPublicDto {
    key?: string;
    tools?: unknown;
}
export interface VerifyMcpSetupPublicDto extends Omit<CreateMcpIntegrationPublicDto, "key" | "name" | "description" | "worldIds" | "saveAsDraft" | "defaultPolicy"> {
    id: string;
}
export interface WorldCapabilityPublicDto {
    key: IntegrationCapabilityKey;
    title: string;
    description: string;
    command: string;
    override: IntegrationGate;
    workspaceEnabled: boolean;
    effectiveEnabled: boolean;
}
export interface WorldDetailPublicDto extends WorldsPublicResponseDto {
    iconSeed: string;
}
export interface WorldIntegrationPublicDto {
    worldId: string;
    integration: string;
    enabled: boolean;
    alwaysEnabled: boolean;
    toolPolicies: ConfigurationToolPolicyPublicDto[];
    capabilities?: WorldCapabilityPublicDto[];
}
export interface WorldIntegrationsPublicCollectionDto {
    items: WorldIntegrationPublicDto[];
}
export interface WorldReferencePublicDto {
    id: string;
    name: string;
}
export interface WorldsPublicCollectionDto {
    items: WorldsPublicResponseDto[];
    nextCursor: string | null;
}
export interface WorldsPublicResponseDto {
    id: string;
    name: string;
    description: string;
    createdAt: string;
    updatedAt: string;
}
export type WriteMountFilePublicDto = Record<string, unknown>;
export type KnownApiErrorCode = "approval_already_processed" | "approval_expired" | "approval_interrupted" | "approval_not_found" | "approval_policy_denied" | "browser_disabled" | "browser_profile_busy" | "browser_session_unavailable" | "connect_session_expired" | "connect_session_group_mismatch" | "connect_session_not_awaiting_confirmation" | "connect_session_not_found" | "connect_session_user_mismatch" | "custom_integration_exists" | "custom_integration_invalid_draft" | "custom_integration_invalid_endpoint" | "custom_integration_invalid_key" | "custom_integration_invalid_tools" | "custom_integration_not_found" | "custom_integration_reserved_key" | "execution_file_conflict" | "execution_files_limit_exceeded" | "execution_not_found" | "execution_output_not_found" | "group_membership_protected" | "group_not_found" | "group_protected" | "group_required" | "integration_always_enabled" | "integration_app_profile_logo_invalid" | "integration_auth_scheme_change_not_allowed" | "integration_auth_scheme_not_supported" | "integration_capability_not_supported" | "integration_connection_not_supported" | "integration_credentials_invalid" | "integration_credentials_not_supported" | "integration_disabled" | "integration_invalid_provider" | "integration_oauth_client_invalid" | "integration_provider_unavailable" | "integration_setup_not_supported" | "integration_setup_required" | "integration_tool_not_found" | "invalid_request" | "mcp_integration_exists" | "mcp_integration_invalid_scopes" | "mcp_integration_invalid_url" | "mcp_integration_limit_reached" | "mcp_integration_not_found" | "mcp_integration_registry_initializing" | "mcp_integration_registry_unavailable" | "mcp_integration_server_conflict" | "mcp_integration_unreachable" | "mount_file_conflict" | "mount_file_not_found" | "mount_invalid_path" | "mount_limit" | "mount_not_found" | "mount_path_conflict" | "provider_approval_already_processed" | "provider_approval_invalid_choice" | "provider_approval_required" | "session_busy" | "session_closed" | "session_group_mismatch" | "session_not_found" | "session_user_mismatch" | "session_world_mismatch" | "tool_hook_invalid_draft" | "tool_hook_invalid_scope" | "tool_hook_invalid_timeout" | "tool_hook_invalid_url" | "tool_hook_not_found" | "tool_hook_test_required" | "user_busy" | "user_in_multiple_groups" | "user_not_found" | "user_not_in_group" | "user_protected" | "world_busy" | "world_not_found";
