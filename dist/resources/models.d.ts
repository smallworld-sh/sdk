import type * as Wire from "../wire.js";
export type PaginationInput = {
    cursor?: string;
    limit?: number;
};
export type WorldInput = {
    worldId: string;
};
export type SessionInput = {
    sessionId: string;
};
export type SessionHistoryInput = PaginationInput & SessionInput;
export type UserInput = {
    userId: string;
};
export type GroupInput = {
    groupId: string;
};
export type GroupMemberInput = GroupInput & UserInput;
export type UserGroupInput = UserInput & {
    groupId?: string;
};
export type MountInput = {
    mountId: string;
};
export type MountPathInput = MountInput & {
    path: string;
};
export type CreateWorldInput = Wire.CreateWorldPublicDto;
export type UpdateWorldInput = WorldInput & ((Wire.UpdateWorldPublicDto & {
    name: string;
}) | (Wire.UpdateWorldPublicDto & {
    description: string | null;
}) | (Wire.UpdateWorldPublicDto & {
    iconSeed: string | null;
}));
/** Either identifier name is accepted. When both are supplied, their values must match. */
export type CreateUserInput = ({
    userId: string;
    id?: string;
} | {
    id: string;
    userId?: string;
}) & {
    email?: string | null;
} & ({
    groupId?: string | null;
    groupIds?: never;
} | {
    groupIds: string[];
    groupId?: never;
});
export type UpdateUserInput = UserInput & {
    email: string | null;
};
export type CreateGroupInput = ({
    groupId: string;
    id?: string;
} | {
    id: string;
    groupId?: string;
}) & {
    name?: string | null;
};
export type UpdateGroupInput = GroupInput & {
    name: string | null;
};
export type GetGroupInput = GroupInput & PaginationInput;
export type ApprovalInput = {
    toolCallId: string;
};
export type ApproveToolCallInput = ApprovalInput & {
    remember?: boolean;
};
export type DenyToolCallInput = ApprovalInput & {
    remember?: false;
};
export type RespondToProviderInput = ApprovalInput & {
    approvalId: string;
    choice: string;
};
export type ListApprovalsInput = {
    sessionId?: string;
    executionId?: string;
    pendingOnly?: boolean;
};
export type ToolPolicyInput = {
    integration: string;
    toolName: string;
};
export type WorldToolPolicyInput = WorldInput & ToolPolicyInput;
export type GroupToolPolicyInput = GroupInput & ToolPolicyInput;
export type UserToolPolicyInput = UserGroupInput & ToolPolicyInput;
export type SaveToolPolicyInput = {
    policy: Wire.ToolPolicyValuePublicDto;
};
export type GroupIntegrationInput = GroupInput & {
    integration: string;
};
export type SaveGroupIntegrationInput = GroupIntegrationInput & {
    enabled: boolean;
};
export type UserConnectionInput = UserGroupInput & {
    integration: string;
};
export type GroupConnectionInput = GroupInput & {
    integration: string;
};
export type SaveConnectionInput = {
    credentials: Record<string, string>;
};
export type DeleteUserConnectionInput = UserInput & {
    integration: string;
};
export type CreateConnectSessionInput = UserInput & {
    integration: string;
    redirectUrl?: string | null;
    requireConfirmation?: boolean;
};
export type CreateGroupConnectSessionInput = Omit<CreateConnectSessionInput, "userId"> & GroupInput;
export type ConnectSessionInput = {
    connectSessionId: string;
};
export type ConfirmConnectSessionInput = ConnectSessionInput & ({
    userId: string;
    groupId?: never;
} | {
    groupId: string;
    userId?: never;
});
/** Read and confirm responses omit the one-time browser URL. */
export type ConnectSession = Omit<Wire.ConnectSessionPublicDto, "connectUrl" | "userId" | "groupId"> & ({
    userId: string;
    groupId: null;
} | {
    userId: null;
    groupId: string;
});
export type CreatedUserConnectSession = Omit<ConnectSession, "userId" | "groupId"> & {
    userId: string;
    groupId: null;
    connectUrl: string;
};
export type CreatedGroupConnectSession = Omit<ConnectSession, "userId" | "groupId"> & {
    userId: null;
    groupId: string;
    connectUrl: string;
};
export type MountScope = "global" | "group" | "user";
export type MountSettings = Record<"create" | "update" | "delete" | "move" | "rename", Wire.ToolPolicyValuePublicDto>;
export type MountTargetInput = {
    scope: "global";
    groupId?: null;
    userId?: null;
} | {
    scope: "group";
    groupId: string;
    userId?: null;
} | {
    scope: "user";
    userId: string;
    groupId?: null;
};
export type CreateMountInput = MountTargetInput & {
    path: string;
    description?: string | null;
    settings?: Partial<MountSettings> | null;
};
export type UpdateMountInput = MountInput & {
    path?: string;
    description?: string | null;
    settings?: Partial<MountSettings>;
} & (MountTargetInput | {
    scope?: never;
    groupId?: never;
    userId?: never;
});
export type ListMountsInput = PaginationInput & {
    scope?: MountScope;
    groupId?: string;
    userId?: string;
};
export type WriteMountFileInput = MountPathInput & {
    content: string;
    encoding?: "utf8" | "base64";
};
export type Mount = Omit<Wire.MountPublicDto, "scope" | "settings" | "groupId" | "userId"> & {
    settings: MountSettings;
} & ({
    scope: "global";
    groupId: null;
    userId: null;
} | {
    scope: "group";
    groupId: string;
    userId: null;
} | {
    scope: "user";
    userId: string;
    groupId: null;
});
export type MountsPage = Omit<Wire.MountsPublicCollectionDto, "items"> & {
    items: Mount[];
};
export type MountFile = Omit<Wire.MountFilePublicDto, "type"> & {
    type: "file" | "directory";
};
export type MountFiles = {
    items: MountFile[];
};
export type MountFileContent = Omit<Wire.MountFileContentPublicDto, "type" | "encoding"> & {
    type: "file";
    encoding: "utf8" | "base64";
};
export type MountFileWrite = {
    status: "created" | "updated" | "unchanged";
    entry: MountFile & {
        type: "file";
    };
};
export type MountFolderWrite = {
    status: "created" | "unchanged";
    entry: MountFile & {
        type: "directory";
    };
};
export type UserMounts = {
    items: (Mount & Pick<Wire.UserMountPublicDto, "active" | "shadowedBy">)[];
};
export type ListToolsInput = WorldInput & UserGroupInput;
export type CommandOverviewInput = ListToolsInput & {
    includeSchemas?: boolean;
};
export type CreateBrowserViewerLinkInput = SessionInput & Wire.BrowserPublicViewerRequestDto;
export type BrowserDownloadInput = SessionInput & {
    downloadId: string;
};
/** Whether Browser is on for the session. It says nothing about whether a browser runs. */
export type BrowserAvailability = {
    enabled: boolean;
};
/** A one-time link to the session's live browser. Whoever opens it first controls the signed-in browser until it expires. */
export type BrowserViewerLink = Wire.BrowserPublicViewerResponseDto;
export type DeletedBrowserResource = {
    deleted: true;
};
export type Tools = Omit<Wire.ToolsPublicCollectionDto, "mounts"> & {
    mounts: (Omit<Wire.ToolsMountPublicDto, "settings"> & {
        settings: MountSettings;
    })[];
};
