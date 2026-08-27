import { computed, observable } from "mobx";
import type { WidgetLayoutItem } from "../components/handles/signal-graph/signal-graph-actions";
import type { SignalName } from "../components/widgets/types/signals";
import type {
    SignalConfig,
    WidgetInstance,
} from "../components/widgets/types/widgets";

type ChannelTarget = {
    widgetId: string;
    /** Per-connection receive config (e.g. counter multiplier, chart maxPoints). */
    config: SignalConfig;
};

type Channel = {
    id: string;
    widgetId: string;
    signal: SignalName;

    targets: Map<string, ChannelTarget>;
};

class SignalGraphStore {
    @observable accessor widgets: WidgetInstance[] = [];
    @observable accessor channels: Map<string, Channel> = new Map();
    @observable accessor layouts: WidgetLayoutItem[] = [];

    @observable accessor activeWidgetId: string | null = null;

    @computed
    get $widgetsMap() {
        return this.widgets.reduce(
            (acc, widget) => {
                acc.byId[widget.id] = widget;
                return acc;
            },
            { byId: {} } as { byId: Record<string, WidgetInstance> },
        );
    }

    @computed
    get $activeWidget() {
        return this.$widgetsMap.byId[this.activeWidgetId || ""];
    }

    @computed
    get $availableChannelMap() {
        return [...this.channels.values()].reduce(
            (acc, channel) => {
                const channels = acc.perSignal[channel.signal];

                if (channels) channels.push(channel);
                else acc.perSignal[channel.signal] = [channel];

                return acc;
            },
            {
                perSignal: {} as Partial<Record<SignalName, Channel[]>>,
            },
        );
    }
}

export const signalGraphStore = new SignalGraphStore();
