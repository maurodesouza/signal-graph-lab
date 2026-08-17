import type { WidgetInstance } from "#/components/widgets/types/widgets";
import type { Action } from "#/lib/command";

export type AddWidgetPayload = Pick<WidgetInstance, "type">;

export type ToggleEmitsAndReceivesPayload = {
    id: string;
    signal: string;
};

declare module "#/lib/command/global" {
    interface Actions {
        widgets: {
            add: Action<AddWidgetPayload>;
            activate: Action<string>;

            emits: {
                toggle: Action<ToggleEmitsAndReceivesPayload>;
            };
            receives: {
                toggle: Action<ToggleEmitsAndReceivesPayload>;
            };
        };
    }
}
