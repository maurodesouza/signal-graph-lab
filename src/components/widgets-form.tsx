import { isWidgetType, widgetsMap } from "#/components/widgets/widgets";
import { actions } from "#/lib/command";

export function WidgetsForm() {
    const widgetTypes = Object.entries(widgetsMap);

    function onSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();

        const formData = new FormData(event.currentTarget);
        const type = String(formData.get("type") ?? "");
        const label = String(formData.get("label") ?? "");

        if (!isWidgetType(type)) return;

        actions.widgets.add({
            type,
            label: label || widgetsMap[type].name,
        });

        event.currentTarget.reset();
    }

    return (
        <form onSubmit={onSubmit} className="mt-6 flex items-center gap-4">
            <select name="type" className="rounded border border-gray-300 p-2">
                <option value="">Select a widget</option>
                {widgetTypes.map(([type, widget]) => (
                    <option key={type} value={type}>
                        {widget.name}
                    </option>
                ))}
            </select>

            <input
                type="text"
                name="label"
                placeholder="Widget name"
                className="rounded border border-gray-300 p-2"
            />

            <button
                type="submit"
                className="rounded bg-blue-600 px-4 py-2 font-medium text-white disabled:cursor-not-allowed disabled:opacity-50"
            >
                Add
            </button>
        </form>
    );
}
