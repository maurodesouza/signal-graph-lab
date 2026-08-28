import { observer } from "mobx-react";
import { useCallback } from "react";
import GridLayout, {
    type Layout,
    type LayoutItem,
    WidthProvider,
} from "react-grid-layout/legacy";
import { WIDGET_DRAG_MIME } from "#/components/widgets-sidebar/widgets-sidebar";
import { actions } from "#/lib/command";
import { signalGraphStore } from "#/stores/signal-graph-store";
import { getWidgetDefinition, isWidgetType } from "./widgets/widgets";

import "react-grid-layout/css/styles.css";

const GridLayoutWithWidth = WidthProvider(GridLayout);

const DEFAULT_DROP: LayoutItem = {
    i: "__dropping-elem__",
    x: 0,
    y: 0,
    w: 4,
    h: 6,
};
const DROP_PLACEHOLDER_ID = DEFAULT_DROP.i;

const DEFAULT_GRID = { x: 0, y: 0, w: 4, h: 6, minW: 2, minH: 3 };

export const WidgetsRender = observer(function WidgetsRender() {
    const children = signalGraphStore.widgets.map((widget) => {
        const Render = getWidgetDefinition(widget.type).render;
        const stored = signalGraphStore.layouts.find((l) => l.i === widget.id);
        return (
            <div
                key={widget.id}
                className="rgl-widget h-full"
                data-grid={stored ?? DEFAULT_GRID}
            >
                <Render id={widget.id} />
            </div>
        );
    });

    // Stable callback — only persists layout to the store, never feeds back
    // into RGL (uncontrolled pattern) to avoid render loops.
    const onLayoutChange = useCallback((next: Layout) => {
        const clean = next.filter((item) => item.i !== DROP_PLACEHOLDER_ID);
        actions.widgets.layout.update({
            layout: clean.map((item) => ({
                i: item.i,
                x: item.x,
                y: item.y,
                w: item.w,
                h: item.h,
                minW: item.minW,
                minH: item.minH,
            })),
        });
    }, []);

    const onDrop = useCallback(
        (_nextLayout: Layout, item: LayoutItem | undefined, event: Event) => {
            if (!item) return;

            const dragEvent = event as DragEvent;
            const type = dragEvent.dataTransfer?.getData(WIDGET_DRAG_MIME);

            if (!type || !isWidgetType(type)) return;

            actions.widgets.add({
                type,
                label: getWidgetDefinition(type).name,
                layout: { x: item.x, y: item.y, w: item.w, h: item.h },
            });
        },
        [],
    );

    return (
        <div className="flex min-h-0 flex-1 flex-col overflow-auto p-4">
            <GridLayoutWithWidth
                className="layout"
                style={{ minHeight: "calc(100vh - 8rem)" }}
                cols={12}
                rowHeight={40}
                margin={[12, 12]}
                compactType="vertical"
                isDroppable
                droppingItem={DEFAULT_DROP}
                onLayoutChange={onLayoutChange}
                onDrop={onDrop}
            >
                {children}
            </GridLayoutWithWidth>
        </div>
    );
});
