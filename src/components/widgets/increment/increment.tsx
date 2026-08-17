import type { WidgetProps } from "../types/widgets";
import { Widget } from "../widget/widget";

export function Increment(props: WidgetProps) {
    return (
        <Widget.Provider id={props.id}>
            <Widget.Container>
                <Widget.Header>
                    <strong>Increment</strong>

                    <Widget.Actions.Edit />
                </Widget.Header>
                <Widget.View>
                    <Widget.Centered>
                        <button type="button">+</button>
                    </Widget.Centered>
                </Widget.View>
            </Widget.Container>
        </Widget.Provider>
    );
}
