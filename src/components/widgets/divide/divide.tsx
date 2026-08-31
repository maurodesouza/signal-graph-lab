import { observer } from "mobx-react";
import { Button } from "#/components/ui/button";
import { actions } from "#/lib/command";
import type { WidgetProps } from "../types/widgets";
import { useWidgetInstance } from "../use-widget-instance";
import { Widget } from "../widget/widget";

export const Divide = observer(function Divide(props: WidgetProps) {
    const widget = useWidgetInstance<"divide">(props.id);
    const value = widget?.emitters.get("divide")?.config.value ?? 2;

    function handleClick() {
        actions.widgets.send.signal({
            widgetId: props.id,
            signal: "divide",
            payload: value,
        });
    }

    return (
        <Widget.Provider id={props.id}>
            <Widget.Container>
                <Widget.Header>
                    <span className="flex items-center gap-2">
                        <Widget.Icon />
                        <strong>Divide</strong>
                    </span>

                    <span className="flex items-center gap-1">
                        <Widget.Actions.Edit />
                        <Widget.Actions.Remove />
                    </span>
                </Widget.Header>
                <Widget.View>
                    <Widget.Centered>
                        <Button onClick={handleClick}>÷{value}</Button>
                    </Widget.Centered>
                </Widget.View>
            </Widget.Container>
        </Widget.Provider>
    );
});
