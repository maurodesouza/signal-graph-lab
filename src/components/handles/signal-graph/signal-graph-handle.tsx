import { observable } from "mobx";
import { useEffect } from "react";
import { command } from "#/lib/command";
import { signalGraphStore } from "#/stores/signal-graph-store";
import type {
    AddWidgetPayload,
    SetWidgetLabelPayload,
    ToggleEmitsPayload,
    ToggleReceiveChannelPayload,
} from "./signal-graph-actions";

export function SignalGraphHandle() {
    async function handleAddWidget(payload: AddWidgetPayload) {
        signalGraphStore.widgets.push({
            id: crypto.randomUUID(),
            type: payload.type,
            label: payload.label,
            config: {},
            emitters: new Map(),
            receivers: new Map(),
        });
    }

    async function handleActivateWidget(payload: string) {
        signalGraphStore.activeWidgetId = payload;
    }

    async function handleToggleEmits(payload: ToggleEmitsPayload) {
        const widget = signalGraphStore.$widgetsMap.byId[payload.id];
        if (!widget) return;

        const config = widget.emitters.get(payload.signal);
        const enabled = config ? !config.enabled : true;

        widget.emitters.set(payload.signal, {
            ...(config ?? {}),
            name: payload.signal,
            enabled,
        });

        const channelId = `${widget.id}:${payload.signal}`;
        if (signalGraphStore.channels.has(channelId)) return;

        signalGraphStore.channels.set(channelId, {
            id: channelId,
            widgetId: widget.id,
            signal: payload.signal,
            targets: observable.map<string, { widgetId: string }>(),
        });
    }

    async function handleToggleReceiveChannel(
        payload: ToggleReceiveChannelPayload,
    ) {
        const widget = signalGraphStore.$widgetsMap.byId[payload.widgetId];
        if (!widget) return;

        const channel = signalGraphStore.channels.get(payload.channelId);
        if (!channel) return;

        if (channel.targets.has(payload.widgetId))
            channel.targets.delete(payload.widgetId);
        else
            channel.targets.set(payload.widgetId, {
                widgetId: payload.widgetId,
            });
    }

    async function handleSetWidgetLabel(payload: SetWidgetLabelPayload) {
        const widget = signalGraphStore.$widgetsMap.byId[payload.id];
        if (!widget) return;

        widget.label = payload.label;
    }

    useEffect(() => {
        const disposes = [
            command.handle("widgets.add", handleAddWidget),
            command.handle("widgets.activate", handleActivateWidget),
            command.handle("widgets.emits.toggle", handleToggleEmits),
            command.handle(
                "widgets.receives.channel.toggle",
                handleToggleReceiveChannel,
            ),
            command.handle("widgets.config.label", handleSetWidgetLabel),
        ];

        return () => {
            disposes.map((d) => d());
        };
    }, []);

    return null;
}
