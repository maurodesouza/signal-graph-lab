import { Hash } from "lucide-react";
import type { WidgetDefinition } from "../types/widgets";
import { Counter } from "./counter";

export const counterDefinition: WidgetDefinition = {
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
};
