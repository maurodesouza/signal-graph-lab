import { observer } from "mobx-react";
import { Button } from "#/components/ui/button";
import { actions } from "#/lib/command";
import type { WidgetProps } from "../types/widgets";
import { useWidgetInstance } from "../use-widget-instance";
import { Widget } from "../widget/widget";

const MODE_LABELS = {
    round: "Round",
    ceil: "Ceil",
    floor: "Floor",
} as const;

export const Round = observer(function Round(props: WidgetProps) {
    const widget = useWidgetInstance<"round">(props.id);
    const mode = widget?.emitters.get("round")?.config.mode ?? "round";

    function handleClick() {
        actions.widgets.send.signal({
            widgetId: props.id,
            signal: "round",
            payload: mode,
        });
    }

    return (
        <Widget.Provider id={props.id}>
            <Widget.Container>
                <Widget.Header>
                    <span className="flex items-center gap-2">
                        <Widget.Icon />
                        <strong>Round</strong>
                    </span>

                    <span className="flex items-center gap-1">
                        <Widget.Actions.Edit />
                        <Widget.Actions.Remove />
                    </span>
                </Widget.Header>
                <Widget.View>
                    <Widget.Centered>
                        <Button onClick={handleClick}>
                            {MODE_LABELS[mode]}
                        </Button>
                    </Widget.Centered>
                </Widget.View>
            </Widget.Container>
        </Widget.Provider>
    );
});
