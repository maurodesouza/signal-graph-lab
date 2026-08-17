import { Minus } from "lucide-react";
import type { WidgetDefinition } from "../types/widgets";
import { Decrement } from "./decrement";

export const decrementDefinition: WidgetDefinition = {
    name: "Decrement",
    type: "decrement",
    icon: Minus,

    render: Decrement,

    emits: [
        {
            name: "decrement",
        },
    ],
    receives: [],
};
