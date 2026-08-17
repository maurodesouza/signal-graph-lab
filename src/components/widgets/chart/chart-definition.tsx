import { ChartLine } from "lucide-react";
import { defineWidget } from "../define-widget";
import { Chart } from "./chart";

export type ChartSeries = {
    source: string;
    values: number[];
};

export type ChartState = {
    series: ChartSeries[];
};

export type ChartMarkConfig = {
    maxPoints: number;
    type: "line" | "bar";
};

export const chartDefinition = defineWidget({
    name: "Chart",
    type: "chart",
    icon: ChartLine,

    render: Chart,

    emits: [],
    receives: [
        {
            name: "counter:mark",
            schema: {
                type: "object",
                properties: {
                    maxPoints: {
                        type: "number",
                        title: "Max points",
                        description:
                            "Maximum number of points kept per series.",
                        default: 20,
                        minimum: 1,
                    },
                    type: {
                        type: "string",
                        title: "Chart type",
                        description: "Series type rendered by ECharts.",
                        default: "line",
                        enum: ["line", "bar"],
                    },
                },
            },
            defaults: {
                maxPoints: 20,
                type: "line",
            } as ChartMarkConfig,
        },
    ],

    state: {
        series: [] as ChartState["series"],
    } satisfies ChartState,

    on: {
        "counter:mark": (payload, state, config) => {
            let series = state.series.find((s) => s.source === payload.source);

            if (!series) {
                series = { source: payload.source, values: [] };
                state.series.push(series);
            }

            series.values.push(payload.value);

            if (series.values.length > config.maxPoints) {
                series.values.splice(
                    0,
                    series.values.length - config.maxPoints,
                );
            }
        },
    },
});
