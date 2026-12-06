import type * as Wire from "../wire.js";
/** An update must name at least one setting. */
export type ConfigurationSettingUpdate<Value extends object> = {
    [Key in keyof Value]-?: Required<Pick<Value, Key>> & Partial<Omit<Value, Key>>;
}[keyof Value];
export interface IntegrationConfigurationInput {
    integration: string;
}
export type UpdateIntegrationConfigurationInput = IntegrationConfigurationInput & ConfigurationSettingUpdate<Wire.UpdateIntegrationConfigurationPublicDto>;
export type UpdateIntegrationOAuthAppInput = IntegrationConfigurationInput & ConfigurationSettingUpdate<Wire.UpdateOAuthAppPublicDto>;
export type UpdateIntegrationCapabilitiesInput = IntegrationConfigurationInput & Wire.UpdateCapabilitiesPublicDto;
export type SetWorkspaceToolDefaultInput = IntegrationConfigurationInput & {
    toolName: string;
} & Wire.SaveToolDefaultPublicDto;
export interface WorldConfigurationListInput {
    worldId: string;
}
export type WorldConfigurationInput = WorldConfigurationListInput & IntegrationConfigurationInput;
export type SetWorldConfigurationInput = WorldConfigurationInput & Wire.SaveWorldIntegrationPublicDto;
export type WorldCapabilityInput = WorldConfigurationInput & {
    capability: Wire.IntegrationCapabilityKey;
};
export type SetWorldCapabilityInput = WorldCapabilityInput & Wire.SaveWorldCapabilityPublicDto;
export type UpdateTerminalSettingsInput = ConfigurationSettingUpdate<Wire.UpdateTerminalSettingsPublicDto>;
/** JSON Schema permits provider-specific keywords and nested boolean schemas. */
export interface ToolJsonSchema {
    type?: string | string[];
    title?: string;
    description?: string;
    properties?: Record<string, ToolJsonSchema | boolean>;
    required?: string[];
    items?: ToolJsonSchema | boolean | (ToolJsonSchema | boolean)[];
    additionalProperties?: ToolJsonSchema | boolean;
    $ref?: string;
    $defs?: Record<string, ToolJsonSchema | boolean>;
    [keyword: string]: unknown;
}
/** A tool's top-level input schema describes a JSON object. */
export interface ToolObjectSchema extends ToolJsonSchema {
    type?: "object";
}
export interface CustomToolAnnotations {
    readOnlyHint?: boolean;
    destructiveHint?: boolean;
    idempotentHint?: boolean;
    openWorldHint?: boolean;
    [annotation: string]: unknown;
}
/** Flat OpenAI Responses, Anthropic, or MCP definition. An omitted schema takes no arguments. */
export interface CustomFunctionDefinition {
    name: string;
    description?: string;
    type?: string;
    parameters?: ToolObjectSchema;
    input_schema?: ToolObjectSchema;
    inputSchema?: ToolObjectSchema;
    annotations?: CustomToolAnnotations;
    [property: string]: unknown;
}
/** OpenAI Chat Completions nests its function definition. */
export interface CustomChatToolDefinition {
    type: "function";
    function: CustomFunctionDefinition;
    annotations?: CustomToolAnnotations;
    [property: string]: unknown;
}
export type CustomToolDefinition = CustomFunctionDefinition | CustomChatToolDefinition;
export type CreateCustomIntegrationInput = Omit<Wire.CreateCustomIntegrationPublicDto, "description" | "timeoutMs" | "tools"> & {
    description?: string | null;
    timeoutMs?: number | null;
    tools: CustomToolDefinition[];
};
export interface CustomIntegrationInput {
    key: string;
}
export type UpdateCustomIntegrationInput = CustomIntegrationInput & Omit<Wire.UpdateCustomIntegrationPublicDto, "name" | "description" | "endpointUrl" | "tools"> & {
    name?: string | null;
    description?: string | null;
    endpointUrl?: string | null;
    tools?: CustomToolDefinition[];
};
/** currentKey addresses the saved command. key is the replacement written in the body. */
export interface RenameConfigurationIntegrationInput {
    currentKey: string;
    key: string;
}
export type TestCustomIntegrationDraftInput = Omit<CreateCustomIntegrationInput, "worldIds" | "draftToken"> & {
    draftToken: string;
    command: string;
};
export type TestCustomIntegrationInput = CustomIntegrationInput & Wire.TestCustomIntegrationPublicDto;
export interface McpOAuthAppInput {
    clientId: string;
    clientSecret?: string | null;
}
export type CreateMcpIntegrationInput = Omit<Wire.CreateMcpIntegrationPublicDto, "description" | "oauthApp" | "authorizationServerUrl"> & {
    description?: string | null;
    oauthApp?: McpOAuthAppInput | null;
    authorizationServerUrl?: string | null;
};
export type VerifyMcpSetupInput = Omit<CreateMcpIntegrationInput, "key" | "name" | "description" | "worldIds" | "saveAsDraft" | "defaultPolicy" | "id"> & {
    id: string;
};
export type DetectMcpOAuthInput = Omit<Wire.DetectMcpOAuthPublicDto, "authorizationServerUrl"> & {
    authorizationServerUrl?: string | null;
};
export type UpdateMcpIntegrationInput = CustomIntegrationInput & Omit<Wire.UpdateMcpIntegrationPublicDto, "name" | "description"> & {
    name?: string | null;
    description?: string | null;
};
export interface SearchMcpRegistryInput {
    search?: string;
    cursor?: string;
}
export type TestHookDraftInput = Omit<Wire.TestToolHookDraftPublicDto, "timeoutSeconds"> & {
    /** With providerKey mounts, restrict the hook to one mount. null checks every mount. */
    mountId?: string | null;
    timeoutSeconds?: number | null;
};
export type CreateHookInput = TestHookDraftInput & {
    verificationToken: string;
};
export interface HookInput {
    id: string;
}
export type UpdateHookInput = HookInput & Omit<Wire.UpdateToolHookPublicDto, "timeoutSeconds"> & {
    timeoutSeconds?: number | null;
};
export interface DeletedConfigurationResource {
    deleted: true;
}
