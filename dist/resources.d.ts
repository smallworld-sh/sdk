import type { EndpointFactory } from "./endpoint.js";
import type * as Wire from "./wire.js";
import type * as Model from "./resources/models.js";
export type * from "./resources/models.js";
/** Public runtime resources. Inputs combine path parameters, query filters, and JSON body fields. */
export declare function runtimeResources(api: EndpointFactory): {
    worlds: {
        list: import("./endpoint.js").Endpoint<Model.PaginationInput, Wire.WorldsPublicCollectionDto>;
        create: import("./endpoint.js").Endpoint<Wire.CreateWorldPublicDto, Wire.WorldDetailPublicDto>;
        get: import("./endpoint.js").Endpoint<Model.WorldInput, Wire.WorldDetailPublicDto>;
        update: import("./endpoint.js").Endpoint<Model.UpdateWorldInput, Wire.WorldDetailPublicDto>;
        delete: import("./endpoint.js").Endpoint<Model.WorldInput, Wire.DeleteWorldPublicDto>;
    };
    integrations: {
        list: import("./endpoint.js").Endpoint<Record<never, never>, Wire.IntegrationsPublicCollectionDto>;
        getGroup: import("./endpoint.js").Endpoint<Model.GroupIntegrationInput, Wire.GroupIntegrationPublicDto>;
        setGroup: import("./endpoint.js").Endpoint<Model.SaveGroupIntegrationInput, Wire.GroupIntegrationPublicDto>;
    };
    tools: {
        overview: import("./endpoint.js").Endpoint<Model.CommandOverviewInput, Wire.CommandOverviewPublicDto>;
        list: import("./endpoint.js").Endpoint<Model.ListToolsInput, Model.Tools>;
    };
    policies: {
        list: import("./endpoint.js").Endpoint<Record<never, never>, Wire.ToolPoliciesPublicCollectionDto>;
        listWorld: import("./endpoint.js").Endpoint<Model.WorldInput, Wire.ToolPoliciesPublicCollectionDto>;
        setWorld: import("./endpoint.js").Endpoint<Model.WorldInput & Model.ToolPolicyInput & Model.SaveToolPolicyInput, Wire.ToolPolicyPublicDto>;
        removeWorld: import("./endpoint.js").Endpoint<Model.WorldToolPolicyInput, Wire.ToolPolicyPublicDto>;
        listGroup: import("./endpoint.js").Endpoint<Model.GroupInput, Wire.ToolPoliciesPublicCollectionDto>;
        setGroup: import("./endpoint.js").Endpoint<Model.GroupInput & Model.ToolPolicyInput & Model.SaveToolPolicyInput, Wire.ToolPolicyPublicDto>;
        removeGroup: import("./endpoint.js").Endpoint<Model.GroupToolPolicyInput, Wire.ToolPolicyPublicDto>;
        listUser: import("./endpoint.js").Endpoint<Model.UserGroupInput, Wire.ToolPoliciesPublicCollectionDto>;
        setUser: import("./endpoint.js").Endpoint<Model.UserInput & {
            groupId?: string;
        } & Model.ToolPolicyInput & Model.SaveToolPolicyInput, Wire.ToolPolicyPublicDto>;
        removeUser: import("./endpoint.js").Endpoint<Model.UserToolPolicyInput, Wire.ToolPolicyPublicDto>;
    };
    approvals: {
        list: import("./endpoint.js").Endpoint<Model.ListApprovalsInput, Wire.ToolCallCollectionDto>;
        approve: import("./endpoint.js").Endpoint<Model.ApproveToolCallInput, Wire.ToolCallResponseDto>;
        deny: import("./endpoint.js").Endpoint<Model.DenyToolCallInput, Wire.ToolCallResponseDto>;
        respondToProvider: import("./endpoint.js").Endpoint<Model.RespondToProviderInput, Wire.ToolCallResponseDto>;
    };
    sessions: {
        listExecutions: import("./endpoint.js").Endpoint<Model.SessionHistoryInput, Wire.SessionExecutionPagePublicDto>;
        listToolCalls: import("./endpoint.js").Endpoint<Model.SessionHistoryInput, Wire.SessionToolCallPagePublicDto>;
    };
    browser: {
        /** Checks whether Browser is on for the session. Starts no browser. */
        get: import("./endpoint.js").Endpoint<Model.SessionInput, Model.BrowserAvailability>;
        /** Creates a one-time link to the session's live browser. Create it after verifying which user owns the session. */
        createViewerLink: import("./endpoint.js").Endpoint<Model.CreateBrowserViewerLinkInput, Wire.BrowserPublicViewerResponseDto>;
        /** Forgets the user's saved website sign-ins in the session's group context and revokes viewer links for them. */
        deleteProfile: import("./endpoint.js").Endpoint<Model.SessionInput, Model.DeletedBrowserResource>;
        /** Removes a download from the user's downloads folder in the session's group context. */
        deleteDownload: import("./endpoint.js").Endpoint<Model.BrowserDownloadInput, Model.DeletedBrowserResource>;
    };
    groups: {
        create: import("./endpoint.js").Endpoint<Model.CreateGroupInput, Wire.GroupPublicDto>;
        list: import("./endpoint.js").Endpoint<Model.PaginationInput, Wire.GroupsPublicCollectionDto>;
        get: import("./endpoint.js").Endpoint<Model.GetGroupInput, Wire.GroupDetailPublicDto>;
        update: import("./endpoint.js").Endpoint<Model.UpdateGroupInput, Wire.GroupPublicDto>;
        delete: import("./endpoint.js").Endpoint<Model.GroupInput, Wire.DeleteGroupPublicResponseDto>;
        /** Moves a user who belongs to at most one group into this group. */
        moveUser: import("./endpoint.js").Endpoint<Model.GroupMemberInput, Wire.UsersPublicResponseDto>;
        /** Adds this membership while keeping the user's other groups. */
        addUser: import("./endpoint.js").Endpoint<Model.GroupMemberInput, Wire.UsersPublicResponseDto>;
        removeUser: import("./endpoint.js").Endpoint<Model.GroupMemberInput, Wire.UsersPublicResponseDto>;
    };
    users: {
        create: import("./endpoint.js").Endpoint<Model.CreateUserInput, Wire.UsersPublicResponseDto>;
        get: import("./endpoint.js").Endpoint<Model.UserInput, Wire.UsersPublicResponseDto>;
        update: import("./endpoint.js").Endpoint<Model.UpdateUserInput, Wire.UsersPublicResponseDto>;
        delete: import("./endpoint.js").Endpoint<Model.UserInput, Wire.DeleteUserPublicResponseDto>;
    };
    connections: {
        list: import("./endpoint.js").Endpoint<Model.UserGroupInput, Wire.ConnectionsPublicCollectionDto>;
        get: import("./endpoint.js").Endpoint<Model.UserConnectionInput, Wire.ConnectionPublicDto>;
        save: import("./endpoint.js").Endpoint<Model.UserInput & {
            groupId?: string;
        } & {
            integration: string;
        } & Model.SaveConnectionInput, Wire.ConnectionPublicDto>;
        delete: import("./endpoint.js").Endpoint<Model.DeleteUserConnectionInput, Wire.DeleteConnectionPublicResponseDto>;
        listGroup: import("./endpoint.js").Endpoint<Model.GroupInput, Wire.ConnectionsPublicCollectionDto>;
        getGroup: import("./endpoint.js").Endpoint<Model.GroupConnectionInput, Wire.ConnectionPublicDto>;
        saveGroup: import("./endpoint.js").Endpoint<Model.GroupInput & {
            integration: string;
        } & Model.SaveConnectionInput, Wire.ConnectionPublicDto>;
        deleteGroup: import("./endpoint.js").Endpoint<Model.GroupConnectionInput, Wire.DeleteConnectionPublicResponseDto>;
    };
    connectSessions: {
        create: import("./endpoint.js").Endpoint<Model.CreateConnectSessionInput, Model.CreatedUserConnectSession>;
        createGroup: import("./endpoint.js").Endpoint<Model.CreateGroupConnectSessionInput, Model.CreatedGroupConnectSession>;
        get: import("./endpoint.js").Endpoint<Model.ConnectSessionInput, Model.ConnectSession>;
        confirm: import("./endpoint.js").Endpoint<Model.ConfirmConnectSessionInput, Model.ConnectSession>;
    };
    mounts: {
        create: import("./endpoint.js").Endpoint<Model.CreateMountInput, Model.Mount>;
        list: import("./endpoint.js").Endpoint<Model.ListMountsInput, Model.MountsPage>;
        get: import("./endpoint.js").Endpoint<Model.MountInput, Model.Mount>;
        update: import("./endpoint.js").Endpoint<Model.UpdateMountInput, Model.Mount>;
        delete: import("./endpoint.js").Endpoint<Model.MountInput, Wire.DeleteMountPublicResponseDto>;
        listFiles: import("./endpoint.js").Endpoint<Model.MountInput, Model.MountFiles>;
        readFile: import("./endpoint.js").Endpoint<Model.MountPathInput, Model.MountFileContent>;
        writeFile: import("./endpoint.js").Endpoint<Model.WriteMountFileInput, Model.MountFileWrite>;
        createFolder: import("./endpoint.js").Endpoint<Model.MountPathInput, Model.MountFolderWrite>;
        deletePath: import("./endpoint.js").Endpoint<Model.MountPathInput, Wire.DeleteMountPublicResponseDto>;
        listUser: import("./endpoint.js").Endpoint<Model.UserGroupInput, Model.UserMounts>;
    };
};
