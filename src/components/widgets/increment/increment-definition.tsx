import type { WidgetDefinition } from "../types/widgets";
import { Increment } from "./increment";

export const incrementDefinition: WidgetDefinition = {
    name: "Increment",
    type: "increment",

    render: Increment,

    emits: [
        {
            name: "increment",
        },
    ],
    receives: [],
};
