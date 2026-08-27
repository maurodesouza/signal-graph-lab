import { Hash } from "lucide-react";
import { defineWidget } from "../define-widget";
import type { RoundMode } from "../round/round-definition";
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

declare module "#/components/widgets/types/signals" {
    interface Signals {
        "counter:mark": { value: number; source: string };
        "counter:sync": number;
    }
}

const ROUNDERS: Record<RoundMode, (n: number) => number> = {
    round: Math.round,
    ceil: Math.ceil,
    floor: Math.floor,
};

export const counterDefinition = defineWidget({
    name: "Counter",
    type: "counter",
    icon: Hash,

    render: Counter,

    emits: [
        {
            name: "counter:mark",
        },
        {
            name: "counter:sync",
        },
    ],
    receives: [
        {
            name: "increment",
            connection: {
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
        },
        {
            name: "decrement",
            connection: {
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
        },
        {
            name: "multiply",
        },
        {
            name: "divide",
        },
        {
            name: "round",
        },
        {
            name: "counter:sync",
        },
    ],

    state: {
        count: 0,
    } satisfies CounterState,

    on: {
        increment: (payload, state, _config, connectionConfig) => {
            state.count += payload * connectionConfig.multiplier;
        },
        decrement: (payload, state, _config, connectionConfig) => {
            state.count -= payload * connectionConfig.multiplier;
        },
        multiply: (payload, state) => {
            state.count *= payload;
        },
        divide: (payload, state) => {
            if (payload === 0) return;
            state.count /= payload;
        },
        round: (payload, state) => {
            state.count = ROUNDERS[payload](state.count);
        },
        "counter:sync": (payload, state) => {
            state.count = payload;
        },
    },
});
