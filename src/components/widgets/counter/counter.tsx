import { Widget } from "../widget/widget";

export function Counter() {
    return (
        <Widget.Provider>
            <Widget.Container>
                <Widget.Header>
                    <strong>Counter</strong>
                </Widget.Header>
                <Widget.View>
                    <Widget.Centered>
                        <span>0</span>
                    </Widget.Centered>
                </Widget.View>
            </Widget.Container>
        </Widget.Provider>
    );
}
