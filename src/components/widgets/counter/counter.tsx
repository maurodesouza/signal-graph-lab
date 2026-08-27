import { observer } from "mobx-react";
import { Button } from "#/components/ui/button";
import { actions } from "#/lib/command";
import type { WidgetProps } from "../types/widgets";
import { useWidgetInstance } from "../use-widget-instance";
import { Widget } from "../widget/widget";

export const Counter = observer(function Counter(props: WidgetProps) {
    const widget = useWidgetInstance<"counter">(props.id);
    const count = widget?.state.count ?? 0;

    function handleMark() {
        actions.widgets.send.signal({
            widgetId: props.id,
            signal: "counter:mark",
            payload: { value: count, source: props.id },
        });
    }

    function handleSync() {
        actions.widgets.send.signal({
            widgetId: props.id,
            signal: "counter:sync",
            payload: count,
        });
    }

    return (
        <Widget.Provider id={props.id}>
            <Widget.Container>
                <Widget.Header>
                    <span className="flex items-center gap-2">
                        <Widget.Icon />
                        <strong>Counter</strong>
                    </span>

                    <span className="flex items-center gap-1">
                        <Widget.Actions.Edit />
                        <Widget.Actions.Remove />
                    </span>
                </Widget.Header>
                <Widget.View>
                    <Widget.Centered>
                        <span className="text-2xl font-semibold">{count}</span>
                    </Widget.Centered>
                    <div className="flex items-center justify-center gap-2 p-2">
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={handleMark}
                        >
                            Mark
                        </Button>
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={handleSync}
                        >
                            Sync
                        </Button>
                    </div>
                </Widget.View>
            </Widget.Container>
        </Widget.Provider>
    );
});
