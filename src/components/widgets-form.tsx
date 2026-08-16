import { useState } from "react";
import { widgetsMap } from "#/components/widgets/widgets";
import { actions } from "#/lib/command";

export function WidgetsForm() {
    const [selectedType, setSelectedType] = useState("");
    const widgetTypes = Object.entries(widgetsMap);

    function onSubmit(event: React.FormEvent) {
        event.preventDefault();
        if (!selectedType) return;
        actions.widgets.add({ type: selectedType });
        setSelectedType("");
    }

    return (
        <form onSubmit={onSubmit} className="mt-6 flex items-center gap-4">
            <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="rounded border border-gray-300 p-2"
            >
                <option value="">Select a widget</option>
                {widgetTypes.map(([type, widget]) => (
                    <option key={type} value={type}>
                        {widget.name}
                    </option>
                ))}
            </select>
            <button
                type="submit"
                disabled={!selectedType}
                className="rounded bg-blue-600 px-4 py-2 font-medium text-white disabled:cursor-not-allowed disabled:opacity-50"
            >
                Add
            </button>
        </form>
    );
}
