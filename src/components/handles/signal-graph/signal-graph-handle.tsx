import { useEffect } from "react";
import { command } from "#/lib/command";
import { signalGraphStore } from "#/stores/signal-graph-store";
import type { AddWidgetPayload } from "./signal-graph-actions";

export function SignalGraphHandle() {
    async function handleAddWidget(payload: AddWidgetPayload) {
        signalGraphStore.widgets.push({
            id: crypto.randomUUID(),
            type: payload.type,
            config: {},
            emitters: [],
            receivers: [],
        });
    }

    async function handleActivateWidget(payload: string) {
        signalGraphStore.activeWidgetId = payload;
    }

    useEffect(() => {
        const disposes = [
            command.handle("widgets.add", handleAddWidget),
            command.handle("widgets.activate", handleActivateWidget),
        ];

        return () => {
            disposes.map((d) => d());
        };
    }, []);

    return null;
}
