import { observable } from "mobx";

type Binding = {
    channel: string;
    sources: string[];
    targets: string[];
};

type Signal = {
    value: any;
    source: string;
    channel: string;
};

class SignalGraphStore {
    @observable accessor widgets: any[] = [];
    @observable accessor bindings: Binding[] = [];
    @observable accessor channels: string[] = [];
    @observable accessor signals: Record<string, Signal> = {};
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
