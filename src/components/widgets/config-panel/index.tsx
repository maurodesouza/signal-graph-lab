import { observer } from "mobx-react";
import { Drawer } from "#/components/drawer";
import type { SignalName } from "#/components/widgets/types/signals";
import { getWidgetDefinition } from "#/components/widgets/widgets";
import { actions } from "#/lib/command";
import { signalGraphStore } from "#/stores/signal-graph-store";

export const ConfigPanel = observer(function ConfigPanel() {
    const widget = signalGraphStore.$activeWidget;
    const definition = widget ? getWidgetDefinition(widget.type) : null;

    function onNameChange(name: string) {
        actions.widgets.config.label({ id: widget.id, label: name });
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

    return (
        <Drawer.Container>
            <Drawer.Header>
                <Drawer.Title>Config Panel</Drawer.Title>

                <Drawer.Close />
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

                    <ul className="flex flex-col gap-1">
                        {definition?.emits.map((emit) => {
                            const config = widget.emitters.get(emit.name);

                            return (
                                <li
                                    key={emit.name}
                                    className="flex items-center gap-2 rounded px-2 py-1 text-sm text-gray-600 hover:bg-gray-50"
                                >
                                    <input
                                        type="checkbox"
                                        checked={!!config?.enabled}
                                        onChange={() =>
                                            onToggleEmits(emit.name)
                                        }
                                        className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                                    />
                                    {emit.name}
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
                        {definition?.receives.map((emit) => {
                            const availableChannels =
                                signalGraphStore.$availableChannelMap.perSignal[
                                    emit.name
                                ] ?? [];

                            return (
                                <li
                                    key={emit.name}
                                    className="flex flex-col gap-1"
                                >
                                    <span className="text-xs font-medium uppercase tracking-wide text-gray-400">
                                        {emit.name}
                                    </span>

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

                                            return (
                                                <li
                                                    key={channel.id}
                                                    className="flex items-center gap-2 rounded px-2 py-1 text-sm text-gray-600 hover:bg-gray-50"
                                                >
                                                    <input
                                                        type="checkbox"
                                                        checked={channel.targets.has(
                                                            widget.id,
                                                        )}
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
