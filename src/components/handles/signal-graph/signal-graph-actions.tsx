import type {
    SignalName,
    SignalPayloadArg,
} from "#/components/widgets/types/signals";
import type { WidgetInstance } from "#/components/widgets/types/widgets";
import type { Action } from "#/lib/command";

export type AddWidgetPayload = Pick<WidgetInstance, "type" | "label">;

export type ToggleEmitsPayload = {
    id: string;
    signal: SignalName;
};

export type ToggleReceiveChannelPayload = {
    widgetId: string;
    channelId: string;
};

export type SetWidgetLabelPayload = {
    id: string;
    label: string;
};

/**
 * Discriminated by `signal`, so `payload` is typed by the signal being sent —
 * and can be omitted entirely for signals declared as `undefined`.
 */
export type SendSignalPayload = {
    [TSignal in SignalName]: {
        widgetId: string;
        signal: TSignal;
    } & SignalPayloadArg<TSignal>;
}[SignalName];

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
