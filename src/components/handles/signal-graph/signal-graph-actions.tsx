import type { WidgetInstance } from "#/components/widgets/types/widgets";
import type { Action } from "#/lib/command";

export type AddWidgetPayload = Pick<WidgetInstance, "type" | "label">;

export type ToggleEmitsPayload = {
    id: string;
    signal: string;
};

export type ToggleReceiveChannelPayload = {
    widgetId: string;
    channelId: string;
};

export type SetWidgetLabelPayload = {
    id: string;
    label: string;
};

export type SendSignalPayload = {
    widgetId: string;
    signal: string;
    payload: any;
};

declare module "#/lib/command/global" {
    interface Actions {
        widgets: {
            add: Action<AddWidgetPayload>;
            activate: Action<string>;

            emits: {
                toggle: Action<ToggleEmitsPayload>;
            };
            receives: {
                channel: {
                    toggle: Action<ToggleReceiveChannelPayload>;
                };
            };

            config: {
                label: Action<SetWidgetLabelPayload>;
            };
            send: {
                signal: Action<SendSignalPayload>;
            };
        };
    }
}
