import { useEffect } from "react";
import { command } from "#/lib/command";
import type { AddWidgetPayload } from "./signal-graph-actions";
import { signalGraphStore } from "#/stores/signal-graph-store";

export function SignalGraphHandle() {
    async function handleAddWidget(payload: AddWidgetPayload) {
        signalGraphStore.widgets.push({ id: crypto.randomUUID(), type: payload.type });
    }

    useEffect(() => {
        const disposes = [command.handle("widgets.add", handleAddWidget)];

        return () => {
            disposes.map((d) => d());
        };
    }, []);

    return null;
}
