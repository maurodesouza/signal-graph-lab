import { observer } from "mobx-react";
import { Button } from "#/components/ui/button";
import { actions } from "#/lib/command";
import type { WidgetProps } from "../types/widgets";
import { useWidgetInstance } from "../use-widget-instance";
import { Widget } from "../widget/widget";

export const Increment = observer(function Increment(props: WidgetProps) {
    const widget = useWidgetInstance<"increment">(props.id);
    const step = widget?.emitters.get("increment")?.config.step ?? 1;

    function handleClick() {
        actions.widgets.send.signal({
            widgetId: props.id,
            signal: "increment",
            payload: step,
        });
    }

    return (
        <Widget.Provider id={props.id}>
            <Widget.Container>
                <Widget.Header>
                    <span className="flex items-center gap-2">
                        <Widget.Icon />
                        <strong>Increment</strong>
                    </span>

                    <span className="flex items-center gap-1">
                        <Widget.Actions.Edit />
                        <Widget.Actions.Remove />
                    </span>
                </Widget.Header>
                <Widget.View>
                    <Widget.Centered>
                        <Button onClick={handleClick}>+</Button>
                    </Widget.Centered>
                </Widget.View>
            </Widget.Container>
        </Widget.Provider>
    );
});
