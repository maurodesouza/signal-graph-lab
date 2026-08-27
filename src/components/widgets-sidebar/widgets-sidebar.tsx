import type { WidgetType } from "#/components/widgets/widgets";
import { widgetsMap } from "#/components/widgets/widgets";

const DRAG_MIME = "application/x-widget-type";

export function WidgetsSidebar() {
    const widgetTypes = Object.entries(widgetsMap);

    function onDragStart(event: React.DragEvent<HTMLButtonElement>) {
        const type = event.currentTarget.dataset.type;
        if (!type) return;

        event.dataTransfer.setData(DRAG_MIME, type);
        event.dataTransfer.setData("text/plain", type);
        event.dataTransfer.effectAllowed = "copy";
    }

    return (
        <aside className="flex h-full w-64 shrink-0 flex-col border-r border-gray-200 bg-white">
            <div className="border-b border-gray-200 p-4">
                <h2 className="text-sm font-semibold text-gray-900">Widgets</h2>
                <p className="mt-1 text-xs text-gray-500">
                    Drag a widget onto the canvas to add it.
                </p>
            </div>

            <ul className="flex flex-1 flex-col gap-2 overflow-auto p-3">
                {widgetTypes.map(([type, widget]) => (
                    <li key={type}>
                        <button
                            type="button"
                            data-type={type}
                            draggable
                            onDragStart={onDragStart}
                            className="flex w-full cursor-grab items-center gap-3 rounded-lg border border-gray-200 bg-white p-3 text-left transition-colors hover:border-gray-300 hover:bg-gray-50 active:cursor-grabbing"
                        >
                            <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-gray-100 text-gray-600">
                                <widget.icon size={16} />
                            </span>

                            <span className="flex flex-col">
                                <span className="text-sm font-medium text-gray-900">
                                    {widget.name}
                                </span>
                                <span className="text-xs text-gray-400">
                                    {type as WidgetType}
                                </span>
                            </span>
                        </button>
                    </li>
                ))}
            </ul>
        </aside>
    );
}

export const WIDGET_DRAG_MIME = DRAG_MIME;
