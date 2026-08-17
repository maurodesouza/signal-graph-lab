import { observer } from "mobx-react";
import { Drawer } from "#/components/drawer";
import { widgetsMap } from "#/components/widgets/widgets";
import { actions } from "#/lib/command";
import { signalGraphStore } from "#/stores/signal-graph-store";

export const ConfigPanel = observer(function ConfigPanel() {
    const widget = signalGraphStore.$activeWidget;
    const definition = widget ? widgetsMap[widget.type] : null;

    function onToggleEmits(signal: string) {
        actions.widgets.emits.toggle({ id: widget.id, signal });
    }

    function onToggleReceives(signal: string) {
        actions.widgets.receives.toggle({ id: widget.id, signal });
    }

    return (
        <Drawer.Container>
            <Drawer.Header>
                <Drawer.Title>Config Panel</Drawer.Title>

                <Drawer.Close />
            </Drawer.Header>

            <Drawer.Content>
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
                            const config = widget.receivers.get(emit.name);

                            return (
                                <li key={emit.name}>
                                    <input
                                        type="checkbox"
                                        checked={!!config?.enabled}
                                        onChange={() =>
                                            onToggleReceives(emit.name)
                                        }
                                    />{" "}
                                    {emit.name}
                                </li>
                            );
                        })}
                    </ul>
                </div>
            </Drawer.Content>
        </Drawer.Container>
    );
});
