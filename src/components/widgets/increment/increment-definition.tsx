import { Plus } from "lucide-react";
import type { WidgetDefinition } from "../types/widgets";
import { Increment } from "./increment";

export const incrementDefinition: WidgetDefinition = {
    name: "Increment",
    type: "increment",
    icon: Plus,

    render: Increment,

    emits: [
        {
            name: "increment",
        },
    ],
    receives: [],
};
