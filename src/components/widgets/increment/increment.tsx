import { Widget } from "../widget/widget";

export function Increment() {
    return (
        <Widget.Provider>
            <Widget.Container>
                <Widget.Header>
                    <strong>Increment</strong>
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
