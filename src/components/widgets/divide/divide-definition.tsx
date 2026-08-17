import { Divide } from "lucide-react";
import { defineWidget } from "../define-widget";
import { Divide as DivideWidget } from "./divide";

declare module "#/components/widgets/types/signals" {
    interface Signals {
        divide: number;
    }
}

export type DivideEmitConfig = {
    value: number;
};

export const divideDefinition = defineWidget({
    name: "Divide",
    type: "divide",
    icon: Divide,

    render: DivideWidget,

    emits: [
        {
            name: "divide",
            schema: {
                type: "object",
                properties: {
                    value: {
                        type: "number",
                        title: "Value",
                        description: "Divisor emitted on each divide.",
                        default: 2,
                        minimum: 1,
                    },
                },
            },
            defaults: {
                value: 2,
            } as DivideEmitConfig,
        },
    ],
    receives: [],
});
