import type {
    EmptyRecord,
    SignalDefinition,
    WidgetDefinition,
    WidgetState,
} from "./types/widgets";

/**
 * Identity helper that infers a widget's signals, state and per-signal configs
 * from the literal it receives, so that:
 *
 * - every signal in `receives` must have a handler in `on` (and nothing else can);
 * - `payload` in each handler is typed by the signal's entry in `Signals`;
 * - `state` in each handler is typed by the widget's own literal;
 * - `config` (3rd arg) in each handler is typed by that signal's `defaults`.
 */
export function defineWidget<
    const TEmits extends
        readonly SignalDefinition[] = readonly SignalDefinition[],
    const TReceives extends
        readonly SignalDefinition[] = readonly SignalDefinition[],
    TState extends WidgetState = EmptyRecord,
>(definition: WidgetDefinition<TState, TEmits, TReceives>) {
    return definition;
}
