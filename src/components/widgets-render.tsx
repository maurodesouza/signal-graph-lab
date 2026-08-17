import { observer } from "mobx-react";
import { widgetsMap } from "#/components/widgets/widgets";
import { signalGraphStore } from "#/stores/signal-graph-store";

export const WidgetsRender = observer(function WidgetsRender() {
    return (
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {signalGraphStore.widgets.map((widget) => {
                const definition = widgetsMap[widget.type];
                if (!definition) return null;

                const Render = definition.render;

                return <Render key={widget.id} id={widget.id} />;
            })}
        </div>
    );
});
