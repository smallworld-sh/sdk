import type { EndpointFactory } from "./endpoint.js";
import type * as Wire from "./wire.js";
import type { CreateCustomIntegrationInput, CreateHookInput, CreateMcpIntegrationInput, CustomIntegrationInput, DeletedConfigurationResource, DetectMcpOAuthInput, HookInput, IntegrationConfigurationInput, RenameConfigurationIntegrationInput, SearchMcpRegistryInput, SetWorkspaceToolDefaultInput, SetWorldCapabilityInput, SetWorldConfigurationInput, TestCustomIntegrationDraftInput, TestCustomIntegrationInput, TestHookDraftInput, UpdateCustomIntegrationInput, UpdateHookInput, UpdateIntegrationCapabilitiesInput, UpdateIntegrationConfigurationInput, UpdateIntegrationOAuthAppInput, UpdateMcpIntegrationInput, UpdateTerminalSettingsInput, VerifyMcpSetupInput, WorldCapabilityInput, WorldConfigurationInput, WorldConfigurationListInput } from "./configuration/inputs.js";
import type { CustomIntegrationConfiguration, CustomIntegrationConfigurations } from "./configuration/models.js";
export type * from "./configuration/inputs.js";
export type * from "./configuration/models.js";
/** Workspace setup operations authenticated with the backend's API key. */
export declare function configurationResources(api: EndpointFactory): {
    configuration: {
        list: import("./endpoint.js").Endpoint<Record<never, never>, Wire.IntegrationConfigurationsPublicCollectionDto>;
        get: import("./endpoint.js").Endpoint<IntegrationConfigurationInput, Wire.IntegrationConfigurationPublicDto>;
        update: import("./endpoint.js").Endpoint<UpdateIntegrationConfigurationInput, Wire.IntegrationConfigurationPublicDto>;
        getOAuthApp: import("./endpoint.js").Endpoint<IntegrationConfigurationInput, Wire.OAuthAppPublicDto>;
        updateOAuthApp: import("./endpoint.js").Endpoint<UpdateIntegrationOAuthAppInput, Wire.OAuthAppPublicDto>;
        updateCapabilities: import("./endpoint.js").Endpoint<UpdateIntegrationCapabilitiesInput, Wire.IntegrationConfigurationPublicDto>;
        setToolDefault: import("./endpoint.js").Endpoint<SetWorkspaceToolDefaultInput, Wire.ToolDefaultPublicDto>;
    };
    worldConfiguration: {
        list: import("./endpoint.js").Endpoint<WorldConfigurationListInput, Wire.WorldIntegrationsPublicCollectionDto>;
        get: import("./endpoint.js").Endpoint<WorldConfigurationInput, Wire.WorldIntegrationPublicDto>;
        set: import("./endpoint.js").Endpoint<SetWorldConfigurationInput, Wire.WorldIntegrationPublicDto>;
        reset: import("./endpoint.js").Endpoint<WorldConfigurationInput, Wire.WorldIntegrationPublicDto>;
        setCapability: import("./endpoint.js").Endpoint<SetWorldCapabilityInput, Wire.WorldIntegrationPublicDto>;
        resetCapability: import("./endpoint.js").Endpoint<WorldCapabilityInput, Wire.WorldIntegrationPublicDto>;
    };
    appProfile: {
        get: import("./endpoint.js").Endpoint<Record<never, never>, Wire.AppProfilePublicDto>;
        set: import("./endpoint.js").Endpoint<Wire.UpdateAppProfilePublicDto, Wire.AppProfilePublicDto>;
        remove: import("./endpoint.js").Endpoint<Record<never, never>, Wire.AppProfilePublicDto>;
    };
    terminalSettings: {
        get: import("./endpoint.js").Endpoint<Record<never, never>, Wire.TerminalSettingsPublicDto>;
        update: import("./endpoint.js").Endpoint<UpdateTerminalSettingsInput, Wire.TerminalSettingsPublicDto>;
    };
    customIntegrations: {
        list: import("./endpoint.js").Endpoint<Record<never, never>, CustomIntegrationConfigurations>;
        create: import("./endpoint.js").Endpoint<CreateCustomIntegrationInput, Wire.CustomIntegrationDto>;
        get: import("./endpoint.js").Endpoint<CustomIntegrationInput, CustomIntegrationConfiguration>;
        update: import("./endpoint.js").Endpoint<UpdateCustomIntegrationInput, CustomIntegrationConfiguration>;
        rename: import("./endpoint.js").Endpoint<RenameConfigurationIntegrationInput, CustomIntegrationConfiguration>;
        rotateSecret: import("./endpoint.js").Endpoint<CustomIntegrationInput, Wire.CustomIntegrationSecretDto>;
        remove: import("./endpoint.js").Endpoint<CustomIntegrationInput, DeletedConfigurationResource>;
        createDraft: import("./endpoint.js").Endpoint<Record<never, never>, Wire.CustomIntegrationDraftCredentialsDto>;
        testDraft: import("./endpoint.js").Endpoint<TestCustomIntegrationDraftInput, Wire.CustomIntegrationDraftTestResultDto>;
        validateTools: import("./endpoint.js").Endpoint<Wire.ValidateCustomIntegrationPublicDto, Wire.CustomIntegrationToolsCheckDto>;
        validateSettings: import("./endpoint.js").Endpoint<Wire.CheckCustomIntegrationSettingsPublicDto, Wire.CustomIntegrationSettingsCheckDto>;
        test: import("./endpoint.js").Endpoint<TestCustomIntegrationInput, Wire.CustomIntegrationTestResultDto>;
    };
    mcpIntegrations: {
        list: import("./endpoint.js").Endpoint<Record<never, never>, Wire.McpIntegrationListDto>;
        create: import("./endpoint.js").Endpoint<CreateMcpIntegrationInput, Wire.McpIntegrationDto>;
        detect: import("./endpoint.js").Endpoint<Wire.DetectMcpIntegrationPublicDto, Wire.McpServerDetectionDto>;
        detectOAuth: import("./endpoint.js").Endpoint<DetectMcpOAuthInput, Wire.McpServerOAuthDto>;
        verifySetup: import("./endpoint.js").Endpoint<VerifyMcpSetupInput, Wire.McpIntegrationSetupDto>;
        verifySavedSetup: import("./endpoint.js").Endpoint<CustomIntegrationInput, Wire.McpIntegrationSetupDto>;
        searchRegistry: import("./endpoint.js").Endpoint<SearchMcpRegistryInput, Wire.McpRegistrySearchDto>;
        get: import("./endpoint.js").Endpoint<CustomIntegrationInput, Wire.McpIntegrationDto>;
        update: import("./endpoint.js").Endpoint<UpdateMcpIntegrationInput, Wire.McpIntegrationDto>;
        rename: import("./endpoint.js").Endpoint<RenameConfigurationIntegrationInput, Wire.McpIntegrationDto>;
        acknowledgeToolChanges: import("./endpoint.js").Endpoint<CustomIntegrationInput, Wire.McpIntegrationDto>;
        remove: import("./endpoint.js").Endpoint<CustomIntegrationInput, DeletedConfigurationResource>;
    };
    hooks: {
        list: import("./endpoint.js").Endpoint<Record<never, never>, Wire.ToolHookListDto>;
        createDraft: import("./endpoint.js").Endpoint<Record<never, never>, Wire.ToolHookDraft>;
        testDraft: import("./endpoint.js").Endpoint<TestHookDraftInput, Wire.ToolHookDraftTestResult>;
        create: import("./endpoint.js").Endpoint<CreateHookInput, Wire.CreatedToolHook>;
        update: import("./endpoint.js").Endpoint<UpdateHookInput, Wire.ToolHook>;
        rotateSecret: import("./endpoint.js").Endpoint<HookInput, Wire.ToolHookSecretDto>;
        test: import("./endpoint.js").Endpoint<HookInput, Wire.ToolHookTestResult>;
        remove: import("./endpoint.js").Endpoint<HookInput, DeletedConfigurationResource>;
    };
};
