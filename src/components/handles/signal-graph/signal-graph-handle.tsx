import { observable } from "mobx";
import { useEffect } from "react";
import type { SignalConfig } from "#/components/widgets/types/widgets";
import { getWidgetDefinition } from "#/components/widgets/widgets";
import { command } from "#/lib/command";
import { signalGraphStore } from "#/stores/signal-graph-store";
import type {
    AddWidgetPayload,
    RemoveWidgetPayload,
    SendSignalPayload,
    SetEmitConfigPayload,
    SetReceiveConfigPayload,
    SetReceiveConnectionConfigPayload,
    SetWidgetLabelPayload,
    ToggleEmitsPayload,
    ToggleReceiveChannelPayload,
    UpdateLayoutPayload,
    WidgetLayoutItem,
} from "./signal-graph-actions";

export function SignalGraphHandle() {
    async function handleAddWidget(payload: AddWidgetPayload) {
        const definition = getWidgetDefinition(payload.type);

        const widgetId = crypto.randomUUID();

        const emitters = new Map();
        for (const emit of definition.emits) {
            emitters.set(emit.name, {
                name: emit.name,
                enabled: true,
                config: structuredClone(emit.defaults ?? {}),
            });

            const channelId = `${widgetId}:${emit.name}`;
            signalGraphStore.channels.set(channelId, {
                id: channelId,
                widgetId,
                signal: emit.name,
                targets: observable.map<
                    string,
                    { widgetId: string; config: SignalConfig }
                >(),
            });
        }

        const receivers = new Map();
        for (const receive of definition.receives) {
            receivers.set(receive.name, {
                name: receive.name,
                config: structuredClone(receive.defaults ?? {}),
            });
        }

        signalGraphStore.widgets.push({
            id: widgetId,
            type: payload.type,
            label: payload.label,
            state: observable.object(structuredClone(definition.state ?? {})),
            emitters: observable.map(emitters),
            receivers: observable.map(receivers),
        });

        const layout = payload.layout ?? { x: 0, y: 0, w: 4, h: 6 };
        signalGraphStore.layouts.push({
            i: widgetId,
            x: layout.x,
            y: layout.y,
            w: layout.w,
            h: layout.h,
            minW: 2,
            minH: 3,
        });
    }

    async function handleRemoveWidget(payload: RemoveWidgetPayload) {
        const widget = signalGraphStore.$widgetsMap.byId[payload.id];
        if (!widget) return;

        // Remove the widget instance.
        const widgetIndex = signalGraphStore.widgets.findIndex(
            (w) => w.id === payload.id,
        );
        if (widgetIndex !== -1) signalGraphStore.widgets.splice(widgetIndex, 1);

        // Remove its emitter channels and any connection targeting it.
        for (const emit of widget.emitters.keys()) {
            signalGraphStore.channels.delete(`${widget.id}:${emit}`);
        }
        for (const channel of signalGraphStore.channels.values()) {
            channel.targets.delete(payload.id);
        }

        // Remove its layout entry.
        const layoutIndex = signalGraphStore.layouts.findIndex(
            (l) => l.i === payload.id,
        );
        if (layoutIndex !== -1) signalGraphStore.layouts.splice(layoutIndex, 1);

        // Clear active selection if it pointed at the removed widget.
        if (signalGraphStore.activeWidgetId === payload.id) {
            signalGraphStore.activeWidgetId = null;
        }
    }

    async function handleUpdateLayout(payload: UpdateLayoutPayload) {
        signalGraphStore.layouts = payload.layout.map((item) => ({
            ...item,
        })) as WidgetLayoutItem[];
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
            ...(config ?? { name: payload.signal, config: {} }),
            name: payload.signal,
            enabled,
        });

        const channelId = `${widget.id}:${payload.signal}`;
        if (!signalGraphStore.channels.has(channelId)) {
            signalGraphStore.channels.set(channelId, {
                id: channelId,
                widgetId: widget.id,
                signal: payload.signal,
                targets: observable.map<
                    string,
                    { widgetId: string; config: SignalConfig }
                >(),
            });
        }
    }

    async function handleToggleReceiveChannel(
        payload: ToggleReceiveChannelPayload,
    ) {
        const widget = signalGraphStore.$widgetsMap.byId[payload.widgetId];
        if (!widget) return;

        const channel = signalGraphStore.channels.get(payload.channelId);
        if (!channel) return;

        if (channel.targets.has(payload.widgetId)) {
            channel.targets.delete(payload.widgetId);
            return;
        }

        const definition = getWidgetDefinition(widget.type);
        const receive = definition.receives.find(
            (r) => r.name === channel.signal,
        );

        channel.targets.set(payload.widgetId, {
            widgetId: payload.widgetId,
            config: structuredClone(receive?.connection?.defaults ?? {}),
        });
    }

    async function handleSetWidgetLabel(payload: SetWidgetLabelPayload) {
        const widget = signalGraphStore.$widgetsMap.byId[payload.id];
        if (!widget) return;

        widget.label = payload.label;
    }

    async function handleSetEmitConfig(payload: SetEmitConfigPayload) {
        const widget = signalGraphStore.$widgetsMap.byId[payload.widgetId];
        if (!widget) return;

        const existing = widget.emitters.get(payload.signal);
        if (!existing) return;

        widget.emitters.set(payload.signal, {
            ...existing,
            config: payload.config,
        });
    }

    async function handleSetReceiveConfig(payload: SetReceiveConfigPayload) {
        const widget = signalGraphStore.$widgetsMap.byId[payload.widgetId];
        if (!widget) return;

        const existing = widget.receivers.get(payload.signal);
        if (!existing) return;

        widget.receivers.set(payload.signal, {
            ...existing,
            config: payload.config,
        });
    }

    async function handleSetReceiveConnectionConfig(
        payload: SetReceiveConnectionConfigPayload,
    ) {
        const channel = signalGraphStore.channels.get(payload.channelId);
        if (!channel) return;

        const target = channel.targets.get(payload.widgetId);
        if (!target) return;

        channel.targets.set(payload.widgetId, {
            ...target,
            config: payload.config,
        });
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

            const definition = getWidgetDefinition(targetWidget.type);
            const handler = definition.on?.[payload.signal];
            if (!handler) continue;

            const receiveConfig = targetWidget.receivers.get(payload.signal);
            handler(
                payload.payload,
                targetWidget.state,
                receiveConfig?.config ?? {},
                target.config ?? {},
            );
        }
    }

    useEffect(() => {
        const disposes = [
            command.handle("widgets.add", handleAddWidget),
            command.handle("widgets.remove", handleRemoveWidget),
            command.handle("widgets.layout.update", handleUpdateLayout),
            command.handle("widgets.activate", handleActivateWidget),
            command.handle("widgets.emits.toggle", handleToggleEmits),
            command.handle(
                "widgets.receives.channel.toggle",
                handleToggleReceiveChannel,
            ),
            command.handle("widgets.config.label", handleSetWidgetLabel),
            command.handle("widgets.emits.config", handleSetEmitConfig),
            command.handle("widgets.receives.config", handleSetReceiveConfig),
            command.handle(
                "widgets.receives.connection.config",
                handleSetReceiveConnectionConfig,
            ),
            command.handle("widgets.send.signal", handleSendSignal),
        ];

        return () => {
            disposes.map((d) => d());
        };
    }, []);

    return null;
}
