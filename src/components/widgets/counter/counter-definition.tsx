import type { WidgetDefinition } from "../types/widgets";
import { Counter } from "./counter";

export const counterDefinition: WidgetDefinition = {
    name: "Counter",
    type: "counter",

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
};
