import { observer } from "mobx-react";
import { Drawer } from "#/components/drawer";
import { widgetsMap } from "#/components/widgets/widgets";
import { actions } from "#/lib/command";
import { signalGraphStore } from "#/stores/signal-graph-store";

export const ConfigPanel = observer(function ConfigPanel() {
    const widget = signalGraphStore.$activeWidget;
    const definition = widget ? widgetsMap[widget.type] : null;

    function onNameChange(name: string) {
        actions.widgets.config.label({ id: widget.id, label: name });
    }

    function onToggleEmits(signal: string) {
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

                <div>
                    <strong>Emits</strong>

                    <ul>
                        {definition?.emits.map((emit) => {
                            const config = widget.emitters.get(emit.name);

                            return (
                                <li key={emit.name}>
                                    <input
                                        type="checkbox"
                                        checked={!!config?.enabled}
                                        onChange={() =>
                                            onToggleEmits(emit.name)
                                        }
                                    />{" "}
                                    {emit.name}
                                </li>
                            );
                        })}
                    </ul>
                </div>

                <div>
                    <strong>Receives</strong>

                    <ul>
                        {definition?.receives.map((emit) => {
                            const availableChannels =
                                signalGraphStore.$availableChannelMap.perSignal[
                                    emit.name
                                ] ?? [];

                            return (
                                <li key={emit.name}>
                                    {emit.name}
                                    <ul>
                                        {availableChannels.map((channel) => {
                                            const owner =
                                                signalGraphStore.$widgetsMap
                                                    .byId[channel.widgetId];
                                            const ownerDefinition = owner
                                                ? widgetsMap[owner.type]
                                                : null;
                                            const OwnerIcon =
                                                ownerDefinition?.icon;
                                            const ownerLabel =
                                                owner?.label ||
                                                ownerDefinition?.name ||
                                                channel.widgetId;

                                            return (
                                                <li key={channel.id}>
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
                                                    />{" "}
                                                    {OwnerIcon && (
                                                        <OwnerIcon size={14} />
                                                    )}{" "}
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
