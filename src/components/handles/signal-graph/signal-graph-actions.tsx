import type { WidgetInstance } from "#/components/widgets/types/widgets";
import type { Action } from "#/lib/command";

export type AddWidgetPayload = Pick<WidgetInstance, "type">;

declare module "#/lib/command/global" {
    interface Actions {
        widgets: {
            add: Action<AddWidgetPayload>;
            activate: Action<string>;
        };
    }
}
