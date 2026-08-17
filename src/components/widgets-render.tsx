import { observer } from "mobx-react";
import React from "react";
import { FlexibleRender } from "#/components/flexible-render";
import { widgetsMap } from "#/components/widgets/widgets";
import { signalGraphStore } from "#/stores/signal-graph-store";

export const WidgetsRender = observer(function WidgetsRender() {
    console.log("signalGraphStore.widgets", signalGraphStore.widgets);

    return (
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {signalGraphStore.widgets.map((widget) => {
                const definition = widgetsMap[widget.type];
                if (!definition) return null;

                return (
                    <React.Fragment key={widget.id}>
                        <FlexibleRender render={definition.render} />
                    </React.Fragment>
                );
            })}
        </div>
    );
});
