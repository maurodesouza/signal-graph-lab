import { signalGraphStore } from "#/stores/signal-graph-store";
import type {
    WidgetConfigOf,
    WidgetInstance,
    WidgetStateOf,
} from "./types/widgets";
import type { WidgetDefinitionOf, WidgetType } from "./widgets";

/**
 * Reads an instance from the store already narrowed to the state/config of the
 * given widget type: `useWidgetInstance<"counter">(id)` gives back
 * `state.count` typed as `number`.
 */
export function useWidgetInstance<TType extends WidgetType>(id: string) {
    return signalGraphStore.$widgetsMap.byId[id] as
        | WidgetInstance<
              WidgetStateOf<WidgetDefinitionOf<TType>>,
              WidgetConfigOf<WidgetDefinitionOf<TType>>
          >
        | undefined;
}
