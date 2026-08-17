import { Minus } from "lucide-react";
import { defineWidget } from "../define-widget";
import { Decrement } from "./decrement";

declare module "#/components/widgets/types/signals" {
    interface Signals {
        decrement: undefined;
    }
}

export const decrementDefinition = defineWidget({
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
});
