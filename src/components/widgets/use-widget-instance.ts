import { signalGraphStore } from "#/stores/signal-graph-store";
import type {
    EmitConfigsOf,
    ReceiveConfigsOf,
    WidgetInstance,
    WidgetStateOf,
} from "./types/widgets";
import type { WidgetDefinitionOf, WidgetType } from "./widgets";

/**
 * Reads an instance from the store already narrowed to the state and per-signal
 * configs of the given widget type: `useWidgetInstance<"counter">(id)` gives
 * back `state.count` typed as `number` and `receivers.get("increment")?.config`
 * typed by the counter's receive defaults.
 */
export function useWidgetInstance<TType extends WidgetType>(id: string) {
    return signalGraphStore.$widgetsMap.byId[id] as
        | WidgetInstance<
              WidgetStateOf<WidgetDefinitionOf<TType>>,
              EmitConfigsOf<WidgetDefinitionOf<TType>>,
              ReceiveConfigsOf<WidgetDefinitionOf<TType>>
          >
        | undefined;
}
