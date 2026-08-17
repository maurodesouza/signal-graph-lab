import { observer } from "mobx-react";
import { signalGraphStore } from "#/stores/signal-graph-store";
import type { WidgetProps } from "../types/widgets";
import { Widget } from "../widget/widget";

export const Counter = observer(function Counter(props: WidgetProps) {
    const widget = signalGraphStore.$widgetsMap.byId[props.id];
    const count = (widget?.state.count as number | undefined) ?? 0;

    return (
        <Widget.Provider id={props.id}>
            <Widget.Container>
                <Widget.Header>
                    <span className="flex items-center gap-2">
                        <Widget.Icon />
                        <strong>Counter</strong>
                    </span>

                    <Widget.Actions.Edit />
                </Widget.Header>
                <Widget.View>
                    <Widget.Centered>
                        <span>{count}</span>
                    </Widget.Centered>
                </Widget.View>
            </Widget.Container>
        </Widget.Provider>
    );
});
