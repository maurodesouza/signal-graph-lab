import { observer } from "mobx-react";
import { FlexibleRender } from "#/components/flexible-render";
import { widgetsMap } from "#/components/widgets/widgets";
import { signalGraphStore } from "#/stores/signal-graph-store";

export const WidgetsRender = observer(function WidgetsRender() {
    console.log("signalGraphStore.widgets", signalGraphStore.widgets);

    return (
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {signalGraphStore.widgets.map((widget) => {
                const definition = widgetsMap[widget.type];
                if (!definition) return null;

                return (
                    <div
                        key={widget.id}
                        className="rounded border border-gray-200 p-4 shadow-sm"
                    >
                        <FlexibleRender render={definition.render} />
                    </div>
                );
            })}
        </div>
    );
});
