import ReactECharts from "echarts-for-react";
import { observer } from "mobx-react";
import { signalGraphStore } from "#/stores/signal-graph-store";
import type { WidgetProps } from "../types/widgets";
import { useWidgetInstance } from "../use-widget-instance";
import { Widget } from "../widget/widget";

export const Chart = observer(function Chart(props: WidgetProps) {
    const widget = useWidgetInstance<"chart">(props.id);
    const series = widget?.state.series ?? [];
    const type = widget?.receivers.get("counter:mark")?.config.type ?? "line";

    const maxLen = series.reduce((max, s) => Math.max(max, s.values.length), 0);

    const option = {
        color: [
            "#2563eb",
            "#16a34a",
            "#dc2626",
            "#d97706",
            "#7c3aed",
            "#0891b2",
            "#db2777",
            "#65a30d",
        ],
        grid: {
            top: series.length > 1 ? 32 : 16,
            right: 16,
            bottom: 24,
            left: 32,
        },
        tooltip: { trigger: "axis" },
        legend: { show: series.length > 1, top: 0 },
        xAxis: {
            type: "category",
            data: Array.from({ length: maxLen }, (_, i) => String(i + 1)),
        },
        yAxis: { type: "value" },
        series: series.map((s) => ({
            name:
                signalGraphStore.$widgetsMap.byId[s.source]?.label ?? s.source,
            type,
            data: [...s.values],
            smooth: type === "line",
        })),
    };

    return (
        <Widget.Provider id={props.id}>
            <Widget.Container>
                <Widget.Header>
                    <span className="flex items-center gap-2">
                        <Widget.Icon />
                        <strong>Chart</strong>
                    </span>

                    <span className="flex items-center gap-1">
                        <Widget.Actions.Edit />
                        <Widget.Actions.Remove />
                    </span>
                </Widget.Header>
                <Widget.View>
                    <ReactECharts
                        option={option}
                        notMerge
                        lazyUpdate
                        style={{ height: "100%", width: "100%" }}
                        opts={{ renderer: "svg" }}
                    />
                </Widget.View>
            </Widget.Container>
        </Widget.Provider>
    );
});
