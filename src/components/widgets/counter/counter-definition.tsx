import { Hash } from "lucide-react";
import { defineWidget } from "../define-widget";
import { Counter } from "./counter";

export type CounterState = {
    count: number;
};

export type CounterConfig = {
    step: number;
};

export const counterDefinition = defineWidget({
    name: "Counter",
    type: "counter",
    icon: Hash,

    render: Counter,

    emits: [],
    receives: [
        {
            name: "increment",
        },
        {
            name: "decrement",
        },
    ],

    state: {
        count: 0,
    } satisfies CounterState,

    config: {
        step: 1,
    } satisfies CounterConfig,

    on: {
        increment: (_payload, state, config) => {
            state.count += config.step;
        },
        decrement: (_payload, state, config) => {
            state.count -= config.step;
        },
    },
});
