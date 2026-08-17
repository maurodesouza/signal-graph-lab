import type { SignalName } from "./types/signals";
import type {
    EmptyRecord,
    WidgetConfig,
    WidgetDefinition,
    WidgetState,
} from "./types/widgets";

/**
 * Identity helper that infers a widget's signals, state and config from the
 * literal it receives, so that:
 *
 * - every signal in `receives` must have a handler in `on` (and nothing else can);
 * - `payload` in each handler is typed by the signal's entry in `Signals`;
 * - `state` and `config` in each handler are typed by the widget's own literals.
 */
export function defineWidget<
    const TEmits extends SignalName = never,
    const TReceives extends SignalName = never,
    TState extends WidgetState = EmptyRecord,
    TConfig extends WidgetConfig = EmptyRecord,
>(definition: WidgetDefinition<TState, TConfig, TEmits, TReceives>) {
    return definition;
}
