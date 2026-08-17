import { Plus } from "lucide-react";
import { defineWidget } from "../define-widget";
import { Increment } from "./increment";

declare module "#/components/widgets/types/signals" {
    interface Signals {
        increment: number;
    }
}

export type IncrementEmitConfig = {
    step: number;
};

export const incrementDefinition = defineWidget({
    name: "Increment",
    type: "increment",
    icon: Plus,

    render: Increment,

    emits: [
        {
            name: "increment",
            schema: {
                type: "object",
                properties: {
                    step: {
                        type: "number",
                        title: "Step",
                        description: "Value emitted on each increment.",
                        default: 1,
                    },
                },
            },
            defaults: {
                step: 1,
            } as IncrementEmitConfig,
        },
    ],
    receives: [],
});
