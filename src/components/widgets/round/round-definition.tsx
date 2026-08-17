import { Ruler } from "lucide-react";
import { defineWidget } from "../define-widget";
import { Round } from "./round";

export type RoundMode = "round" | "ceil" | "floor";

export type RoundEmitConfig = {
    mode: RoundMode;
};

declare module "#/components/widgets/types/signals" {
    interface Signals {
        round: RoundMode;
    }
}

export const roundDefinition = defineWidget({
    name: "Round",
    type: "round",
    icon: Ruler,

    render: Round,

    emits: [
        {
            name: "round",
            schema: {
                type: "object",
                properties: {
                    mode: {
                        type: "string",
                        title: "Mode",
                        description: "Rounding mode applied by the receiver.",
                        default: "round",
                        enum: ["round", "ceil", "floor"],
                    },
                },
            },
            defaults: {
                mode: "round",
            } as RoundEmitConfig,
        },
    ],
    receives: [],
});
