import type { LucideIcon } from "lucide-react";
import type React from "react";
import type { WidgetType } from "../widgets";
import type { SignalName, SignalPayload } from "./signals";

export type WidgetProps = {
    id: string;
};

export type WidgetState = Record<string, unknown>;

export type WidgetConfig = Record<string, unknown>;

/** State/config shape of a widget that declares none. */
export type EmptyRecord = Record<string, never>;

export type SignalDefinition<TSignal extends SignalName = SignalName> = {
    name: TSignal;
};

export type WidgetEmitConfig = {
    name: SignalName;
    enabled: boolean;
};

export type WidgetReceiveConfig = {
    name: SignalName;
};

export type SignalHandler<
    TSignal extends SignalName,
    TState extends WidgetState,
    TConfig extends WidgetConfig,
> = (payload: SignalPayload<TSignal>, state: TState, config: TConfig) => void;

/**
 * One handler per received signal — no more, no less.
 */
export type SignalHandlers<
    TReceives extends SignalName,
    TState extends WidgetState,
    TConfig extends WidgetConfig,
> = {
    [TSignal in TReceives]: SignalHandler<TSignal, TState, TConfig>;
};

/**
 * `on` is required when the widget declares `receives`, and forbidden when it
 * does not.
 */
type WidgetHandlersPart<
    TReceives extends SignalName,
    TState extends WidgetState,
    TConfig extends WidgetConfig,
> = [TReceives] extends [never]
    ? { on?: never }
    : { on: SignalHandlers<TReceives, TState, TConfig> };

export type WidgetDefinition<
    TState extends WidgetState = EmptyRecord,
    TConfig extends WidgetConfig = EmptyRecord,
    TEmits extends SignalName = never,
    TReceives extends SignalName = never,
> = {
    type: string;
    name: string;
    icon: LucideIcon;

    render: (props: WidgetProps) => React.JSX.Element;

    emits: readonly SignalDefinition<TEmits>[];
    receives: readonly SignalDefinition<TReceives>[];

    state?: TState;
    config?: TConfig;
} & WidgetHandlersPart<NoInfer<TReceives>, NoInfer<TState>, NoInfer<TConfig>>;

/**
 * Type-erased view of a definition, for code that dispatches over widgets it
 * cannot know statically (renderer, config panel, signal dispatcher).
 */
export type AnyWidgetDefinition = {
    type: string;
    name: string;
    icon: LucideIcon;

    render: (props: WidgetProps) => React.JSX.Element;

    emits: readonly SignalDefinition[];
    receives: readonly SignalDefinition[];

    state?: WidgetState;
    config?: WidgetConfig;
    on?: Partial<
        Record<
            SignalName,
            // biome-ignore lint/suspicious/noExplicitAny: erased handler, narrowed by the owning definition
            (payload: any, state: any, config: any) => void
        >
    >;
};

export type WidgetStateOf<TDefinition extends AnyWidgetDefinition> =
    NonNullable<TDefinition["state"]>;

export type WidgetConfigOf<TDefinition extends AnyWidgetDefinition> =
    NonNullable<TDefinition["config"]>;

export type WidgetInstance<
    TState extends WidgetState = WidgetState,
    TConfig extends WidgetConfig = WidgetConfig,
> = {
    id: string;
    type: WidgetType;
    label: string;
    config: TConfig;
    state: TState;

    emitters: Map<SignalName, WidgetEmitConfig>;
    receivers: Map<SignalName, WidgetReceiveConfig>;
};
