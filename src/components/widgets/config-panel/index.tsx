import { observer } from "mobx-react";
import { Drawer } from "#/components/drawer";
import { signalGraphStore } from "#/stores/signal-graph-store";

export const ConfigPanel = observer(function ConfigPanel() {
    return (
        <Drawer.Container>
            <Drawer.Header>
                <Drawer.Title>Config Panel</Drawer.Title>

                <Drawer.Close />
            </Drawer.Header>

            <Drawer.Content>
                <div>{signalGraphStore.activeWidgetId}</div>
            </Drawer.Content>
        </Drawer.Container>
    );
});
