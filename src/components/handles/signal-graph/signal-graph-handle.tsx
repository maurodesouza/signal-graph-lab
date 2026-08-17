import { observable } from "mobx";
import { useEffect } from "react";
import { widgetsMap } from "#/components/widgets/widgets";
import { command } from "#/lib/command";
import { signalGraphStore } from "#/stores/signal-graph-store";
import type {
    AddWidgetPayload,
    SendSignalPayload,
    SetWidgetLabelPayload,
    ToggleEmitsPayload,
    ToggleReceiveChannelPayload,
} from "./signal-graph-actions";

export function SignalGraphHandle() {
    async function handleAddWidget(payload: AddWidgetPayload) {
        const definition = widgetsMap[payload.type];
        const initialState = definition?.state
            ? observable.object(structuredClone(definition.state))
            : observable.object({});

        signalGraphStore.widgets.push({
            id: crypto.randomUUID(),
            type: payload.type,
            label: payload.label,
            config: {},
            state: initialState,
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

    async function handleSendSignal(payload: SendSignalPayload) {
        const widget = signalGraphStore.$widgetsMap.byId[payload.widgetId];
        if (!widget) return;

        const emitterConfig = widget.emitters.get(payload.signal);
        if (!emitterConfig?.enabled) return;

        const channelId = `${widget.id}:${payload.signal}`;
        const channel = signalGraphStore.channels.get(channelId);
        if (!channel) return;

        for (const target of channel.targets.values()) {
            const targetWidget =
                signalGraphStore.$widgetsMap.byId[target.widgetId];
            if (!targetWidget) continue;

            const definition = widgetsMap[targetWidget.type];
            const handler = definition?.on?.[payload.signal];
            if (!handler) continue;

            handler(payload.payload, targetWidget.state, targetWidget.config);
        }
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
            command.handle("widgets.send.signal", handleSendSignal),
        ];

        return () => {
            disposes.map((d) => d());
        };
    }, []);

    return null;
}
