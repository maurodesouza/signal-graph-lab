import { Hash } from "lucide-react";
import { defineWidget } from "../define-widget";
import { Counter } from "./counter";

export type CounterState = {
    count: number;
};

export type CounterIncrementConfig = {
    multiplier: number;
};

export type CounterDecrementConfig = {
    multiplier: number;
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
            schema: {
                type: "object",
                properties: {
                    multiplier: {
                        type: "number",
                        title: "Multiplier",
                        description:
                            "Multiply the incoming increment value by this factor.",
                        default: 1,
                    },
                },
            },
            defaults: {
                multiplier: 1,
            } as CounterIncrementConfig,
        },
        {
            name: "decrement",
            schema: {
                type: "object",
                properties: {
                    multiplier: {
                        type: "number",
                        title: "Multiplier",
                        description:
                            "Multiply the incoming decrement value by this factor.",
                        default: 1,
                    },
                },
            },
            defaults: {
                multiplier: 1,
            } as CounterDecrementConfig,
        },
    ],

    state: {
        count: 0,
    } satisfies CounterState,

    on: {
        increment: (payload, state, config) => {
            state.count += payload * config.multiplier;
        },
        decrement: (payload, state, config) => {
            state.count -= payload * config.multiplier;
        },
    },
});
