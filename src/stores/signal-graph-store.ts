import { computed, observable } from "mobx";
import type { SignalName } from "../components/widgets/types/signals";
import type { WidgetInstance } from "../components/widgets/types/widgets";

type ChannelTarget = {
    widgetId: string;
};

type Channel = {
    id: string;
    widgetId: string;
    signal: SignalName;

    targets: Map<string, ChannelTarget>;
};

type Binding = {
    channel: string;
    sources: string[];
    targets: string[];
};

type Signal = {
    value: unknown;
    source: string;
    channel: string;
};

class SignalGraphStore {
    @observable accessor widgets: WidgetInstance[] = [];
    @observable accessor bindings: Binding[] = [];
    @observable accessor channels: Map<string, Channel> = new Map();
    @observable accessor signals: Record<string, Signal> = {};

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

/**
 * {
    "widgets": [],
    "bindings": [
        {
            "channel": "filter:abc",
            "sources": ["filter-a.value"],
            "targets": ["chart-1.filters", "grid-1.filters"]
        },
        {
            "channel": "selection:customer",
            "sources": [
                "grid-1.selection",
                "grid-2.selection",
                "chart-1.selection"
            ],
            "targets": [
                "grid-1.selection",
                "grid-2.selection",
                "chart-1.selection"
            ]
        }
    ],
    "signals": {
        "filter:def": {
            "value": ["active"],
            "source": "filter-b"
        },
        "selection:customer": {
            "value": {
                "customerId": 123
            },
            "revision": 27,
            "source": "grid-1"
        }
    },

    "events": []
}

 */
