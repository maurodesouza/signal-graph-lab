import type { WidgetProps } from "../types/widgets";
import { Widget } from "../widget/widget";

export function Decrement(props: WidgetProps) {
    return (
        <Widget.Provider id={props.id}>
            <Widget.Container>
                <Widget.Header>
                    <span className="flex items-center gap-2">
                        <Widget.Icon />
                        <strong>Decrement</strong>
                    </span>

                    <Widget.Actions.Edit />
                </Widget.Header>
                <Widget.View>
                    <Widget.Centered>
                        <button type="button">-</button>
                    </Widget.Centered>
                </Widget.View>
            </Widget.Container>
        </Widget.Provider>
    );
}
