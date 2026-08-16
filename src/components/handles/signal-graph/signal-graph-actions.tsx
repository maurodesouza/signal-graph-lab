import type { Action } from "#/lib/command";

export type AddWidgetPayload = {
    type: string;
    config?: Record<string, unknown>;
};

declare module "#/lib/command/global" {
    interface Actions {
        widgets: {
            add: Action<AddWidgetPayload>;
        };
    }
}
