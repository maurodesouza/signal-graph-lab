import { Plus } from "lucide-react";
import { defineWidget } from "../define-widget";
import { Increment } from "./increment";

declare module "#/components/widgets/types/signals" {
    interface Signals {
        increment: undefined;
    }
}

export const incrementDefinition = defineWidget({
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
});
