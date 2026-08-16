import type { WidgetDefinition } from "../types/widgets";
import { Decrement } from "./decrement";

export const decrementDefinition: WidgetDefinition = {
    name: "Decrement",
    type: "decrement",

    render: Decrement,

    emits: [
        {
            name: "decrement",
        },
    ],
    receives: [],
};
