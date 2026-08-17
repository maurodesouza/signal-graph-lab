import { Minus } from "lucide-react";
import { defineWidget } from "../define-widget";
import { Decrement } from "./decrement";

declare module "#/components/widgets/types/signals" {
    interface Signals {
        decrement: number;
    }
}

export type DecrementEmitConfig = {
    step: number;
};

export const decrementDefinition = defineWidget({
    name: "Decrement",
    type: "decrement",
    icon: Minus,

    render: Decrement,

    emits: [
        {
            name: "decrement",
            schema: {
                type: "object",
                properties: {
                    step: {
                        type: "number",
                        title: "Step",
                        description: "Value emitted on each decrement.",
                        default: 1,
                    },
                },
            },
            defaults: {
                step: 1,
            } as DecrementEmitConfig,
        },
    ],
    receives: [],
});
