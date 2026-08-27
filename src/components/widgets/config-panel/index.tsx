import { ChevronDown, Trash2 } from "lucide-react";
import { observer } from "mobx-react";
import { Drawer } from "#/components/drawer";
import { Button } from "#/components/ui/button";
import { Collapsible } from "#/components/ui/collapsible";
import type { SignalName } from "#/components/widgets/types/signals";
import type { SignalConfig } from "#/components/widgets/types/widgets";
import { getWidgetDefinition } from "#/components/widgets/widgets";
import { actions } from "#/lib/command";
import { signalGraphStore } from "#/stores/signal-graph-store";
import { SignalConfigForm } from "./signal-config-form";

export const ConfigPanel = observer(function ConfigPanel() {
    const widget = signalGraphStore.$activeWidget;
    const definition = widget ? getWidgetDefinition(widget.type) : null;

    function onNameChange(name: string) {
        actions.widgets.config.label({ id: widget.id, label: name });
    }

    function onRemove() {
        if (!widget) return;
        actions.widgets.remove({ id: widget.id });
        actions.drawer.close();
    }

    function onToggleEmits(signal: SignalName) {
        actions.widgets.emits.toggle({ id: widget.id, signal });
    }

    function onToggleReceiveChannel(channelId: string) {
        actions.widgets.receives.channel.toggle({
            widgetId: widget.id,
            channelId,
        });
    }

    function onEmitConfigChange(signal: SignalName, config: SignalConfig) {
        actions.widgets.emits.config({
            widgetId: widget.id,
            signal,
            config,
        });
    }

    function onReceiveConfigChange(signal: SignalName, config: SignalConfig) {
        actions.widgets.receives.config({
            widgetId: widget.id,
            signal,
            config,
        });
    }

    function onReceiveConnectionConfigChange(
        channelId: string,
        config: SignalConfig,
    ) {
        actions.widgets.receives.connection.config({
            channelId,
            widgetId: widget.id,
            config,
        });
    }

    return (
        <Drawer.Container>
            <Drawer.Header>
                <Drawer.Title>Config Panel</Drawer.Title>

                <div className="flex items-center gap-2">
                    <Button variant="destructive" size="sm" onClick={onRemove}>
                        <Trash2 size={14} />
                        Remove
                    </Button>

                    <Drawer.Close />
                </div>
            </Drawer.Header>

            <Drawer.Content>
                <div>
                    <label
                        htmlFor="widget-name"
                        className="block text-sm font-medium"
                    >
                        Name
                    </label>

                    <input
                        id="widget-name"
                        type="text"
                        value={widget.label}
                        onChange={(e) => onNameChange(e.target.value)}
                        className="mt-1 w-full rounded border border-gray-300 p-2"
                    />
                </div>

                <Drawer.Divider />

                <div>
                    <strong className="block mb-2 text-sm font-semibold text-gray-700">
                        Emits
                    </strong>

                    <ul className="flex flex-col gap-2">
                        {definition?.emits.map((emit) => {
                            const config = widget.emitters.get(emit.name);
                            const enabled = !!config?.enabled;

                            return (
                                <li
                                    key={emit.name}
                                    className="flex flex-col gap-1"
                                >
                                    <div className="flex items-center gap-2 rounded px-2 py-1 text-sm text-gray-600 hover:bg-gray-50">
                                        <input
                                            type="checkbox"
                                            checked={enabled}
                                            onChange={() =>
                                                onToggleEmits(emit.name)
                                            }
                                            className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                                        />
                                        {emit.name}
                                    </div>

                                    {enabled && emit.schema && (
                                        <Collapsible.Root className="ml-6">
                                            <Collapsible.Trigger className="flex items-center gap-1 text-xs text-gray-500 hover:text-gray-700">
                                                <ChevronDown
                                                    size={12}
                                                    className="data-[state=open]:rotate-180 transition-transform"
                                                />
                                                Settings
                                            </Collapsible.Trigger>
                                            <Collapsible.Content className="mt-2">
                                                <SignalConfigForm
                                                    definition={emit}
                                                    config={
                                                        config?.config ?? {}
                                                    }
                                                    onChange={(cfg) =>
                                                        onEmitConfigChange(
                                                            emit.name,
                                                            cfg,
                                                        )
                                                    }
                                                />
                                            </Collapsible.Content>
                                        </Collapsible.Root>
                                    )}
                                </li>
                            );
                        })}
                    </ul>
                </div>

                <Drawer.Divider />

                <div>
                    <strong className="block mb-2 text-sm font-semibold text-gray-700">
                        Receives
                    </strong>

                    <ul className="flex flex-col gap-3">
                        {definition?.receives.map((receive) => {
                            const availableChannels =
                                signalGraphStore.$availableChannelMap.perSignal[
                                    receive.name
                                ] ?? [];
                            const receiveConfig = widget.receivers.get(
                                receive.name,
                            );

                            return (
                                <li
                                    key={receive.name}
                                    className="flex flex-col gap-1"
                                >
                                    <span className="text-xs font-medium uppercase tracking-wide text-gray-400">
                                        {receive.name}
                                    </span>

                                    {receive.schema && (
                                        <Collapsible.Root className="ml-6">
                                            <Collapsible.Trigger className="flex items-center gap-1 text-xs text-gray-500 hover:text-gray-700">
                                                <ChevronDown
                                                    size={12}
                                                    className="data-[state=open]:rotate-180 transition-transform"
                                                />
                                                General settings
                                            </Collapsible.Trigger>
                                            <Collapsible.Content className="mt-2">
                                                <SignalConfigForm
                                                    definition={receive}
                                                    config={
                                                        receiveConfig?.config ??
                                                        {}
                                                    }
                                                    onChange={(cfg) =>
                                                        onReceiveConfigChange(
                                                            receive.name,
                                                            cfg,
                                                        )
                                                    }
                                                />
                                            </Collapsible.Content>
                                        </Collapsible.Root>
                                    )}

                                    <ul className="ml-2 flex flex-col gap-1 border-l border-gray-200 pl-3">
                                        {availableChannels.map((channel) => {
                                            const owner =
                                                signalGraphStore.$widgetsMap
                                                    .byId[channel.widgetId];
                                            const ownerDefinition = owner
                                                ? getWidgetDefinition(
                                                      owner.type,
                                                  )
                                                : null;
                                            const OwnerIcon =
                                                ownerDefinition?.icon;
                                            const ownerLabel =
                                                owner?.label ||
                                                ownerDefinition?.name ||
                                                channel.widgetId;
                                            const connected =
                                                channel.targets.has(widget.id);
                                            const connectionConfig =
                                                channel.targets.get(widget.id)
                                                    ?.config ?? {};

                                            return (
                                                <li
                                                    key={channel.id}
                                                    className="flex flex-col gap-1"
                                                >
                                                    <div className="flex items-center gap-2 rounded px-2 py-1 text-sm text-gray-600 hover:bg-gray-50">
                                                        <input
                                                            type="checkbox"
                                                            checked={connected}
                                                            onChange={() =>
                                                                onToggleReceiveChannel(
                                                                    channel.id,
                                                                )
                                                            }
                                                            className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                                                        />
                                                        {OwnerIcon && (
                                                            <OwnerIcon
                                                                size={14}
                                                                className="text-gray-400"
                                                            />
                                                        )}
                                                        {ownerLabel}
                                                    </div>

                                                    {connected &&
                                                        receive.connection
                                                            ?.schema && (
                                                            <Collapsible.Root className="ml-6">
                                                                <Collapsible.Trigger className="flex items-center gap-1 text-xs text-gray-500 hover:text-gray-700">
                                                                    <ChevronDown
                                                                        size={
                                                                            12
                                                                        }
                                                                        className="data-[state=open]:rotate-180 transition-transform"
                                                                    />
                                                                    Connection
                                                                    settings
                                                                </Collapsible.Trigger>
                                                                <Collapsible.Content className="mt-2">
                                                                    <SignalConfigForm
                                                                        definition={{
                                                                            name: receive.name,
                                                                            schema: receive
                                                                                .connection
                                                                                ?.schema,
                                                                            uiSchema:
                                                                                receive
                                                                                    .connection
                                                                                    ?.uiSchema,
                                                                        }}
                                                                        config={
                                                                            connectionConfig
                                                                        }
                                                                        onChange={(
                                                                            cfg,
                                                                        ) =>
                                                                            onReceiveConnectionConfigChange(
                                                                                channel.id,
                                                                                cfg,
                                                                            )
                                                                        }
                                                                    />
                                                                </Collapsible.Content>
                                                            </Collapsible.Root>
                                                        )}
                                                </li>
                                            );
                                        })}
                                    </ul>
                                </li>
                            );
                        })}
                    </ul>
                </div>
            </Drawer.Content>
        </Drawer.Container>
    );
});
