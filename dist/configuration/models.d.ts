import type * as Wire from "../wire.js";
/** Saved configuration reads never return the one-time signing secret. */
export type CustomIntegrationConfiguration = Omit<Wire.CustomIntegrationDto, "signingSecret">;
export interface CustomIntegrationConfigurations {
    items: CustomIntegrationConfiguration[];
}
