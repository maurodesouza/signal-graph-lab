import { Hash } from "lucide-react";
import type { WidgetDefinition } from "../types/widgets";
import { Counter } from "./counter";

type CounterState = {
    count: number;
};

export const counterDefinition: WidgetDefinition<CounterState> = {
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
    },

    on: {
        increment: (_payload, state, _config) => {
            state.count++;
        },
        decrement: (_payload, state, _config) => {
            state.count--;
        },
    },
};
