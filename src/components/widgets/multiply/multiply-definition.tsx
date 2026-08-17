import { Asterisk } from "lucide-react";
import { defineWidget } from "../define-widget";
import { Multiply } from "./multiply";

declare module "#/components/widgets/types/signals" {
    interface Signals {
        multiply: number;
    }
}

export type MultiplyEmitConfig = {
    value: number;
};

export const multiplyDefinition = defineWidget({
    name: "Multiply",
    type: "multiply",
    icon: Asterisk,

    render: Multiply,

    emits: [
        {
            name: "multiply",
            schema: {
                type: "object",
                properties: {
                    value: {
                        type: "number",
                        title: "Value",
                        description: "Factor emitted on each multiply.",
                        default: 2,
                    },
                },
            },
            defaults: {
                value: 2,
            } as MultiplyEmitConfig,
        },
    ],
    receives: [],
});
