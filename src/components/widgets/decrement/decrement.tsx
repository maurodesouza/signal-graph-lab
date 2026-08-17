import { Widget } from "../widget/widget";

export function Decrement() {
    return (
        <Widget.Provider>
            <Widget.Container>
                <Widget.Header>
                    <strong>Decrement</strong>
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
