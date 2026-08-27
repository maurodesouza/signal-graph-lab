import type { RJSFSchema, UiSchema } from "@rjsf/utils";
import type { LucideIcon } from "lucide-react";
import type React from "react";
import type { WidgetType } from "../widgets";
import type { SignalName, SignalPayload } from "./signals";

export type WidgetProps = {
    id: string;
};

export type WidgetState = Record<string, unknown>;
export type SignalConfig = Record<string, unknown>;

/** State/config shape of a widget that declares none. */
export type EmptyRecord = Record<string, never>;

export type SignalConnectionDefinition<
    TConnectionConfig extends SignalConfig = SignalConfig,
> = {
    schema?: RJSFSchema;
    uiSchema?: UiSchema;
    defaults?: TConnectionConfig;
};

export type SignalDefinition<
    TSignal extends SignalName = SignalName,
    TConfig extends SignalConfig = SignalConfig,
    TConnectionConfig extends SignalConfig = SignalConfig,
> = {
    name: TSignal;
    schema?: RJSFSchema;
    uiSchema?: UiSchema;
    defaults?: TConfig;
    connection?: SignalConnectionDefinition<TConnectionConfig>;
};

// ---------------------------------------------------------------------------
// Per-signal config extraction
// ---------------------------------------------------------------------------

/** Extracts the config type from a single `SignalDefinition`'s `defaults`. */
export type SignalConfigOf<D extends SignalDefinition> = D extends {
    defaults: infer C extends SignalConfig;
}
    ? C
    : EmptyRecord;

/**
 * Extracts the per-connection config type from a single `SignalDefinition`'s
 * `connection.defaults`.
 */
export type SignalConnectionConfigOf<D extends SignalDefinition> = D extends {
    connection: {
        defaults: infer C extends SignalConfig;
    };
}
    ? C
    : EmptyRecord;

/** Maps each signal name in a definition array to its config type. */
export type SignalConfigMap<T extends readonly SignalDefinition[]> = {
    [D in T[number] as D["name"] & SignalName]: SignalConfigOf<D>;
};

/** Maps each signal name in a definition array to its per-connection config type. */
export type SignalConnectionConfigMap<T extends readonly SignalDefinition[]> = {
    [D in T[number] as D["name"] & SignalName]: SignalConnectionConfigOf<D>;
};

// ---------------------------------------------------------------------------
// Instance-level binding configs (runtime, type-erased)
// ---------------------------------------------------------------------------

export type WidgetEmitConfig = {
    name: SignalName;
    enabled: boolean;
    config: SignalConfig;
};

export type WidgetReceiveConfig = {
    name: SignalName;
    config: SignalConfig;
};

// ---------------------------------------------------------------------------
// Typed binding maps (for `useWidgetInstance` consumers)
// ---------------------------------------------------------------------------

/**
 * Structural view over `Map<SignalName, WidgetEmitConfig>` where `get` is
 * narrowed per signal so that `emitters.get("increment")?.config` is typed.
 */
export type EmitBindingMap<
    TConfigs extends Record<string, SignalConfig> = Record<
        string,
        SignalConfig
    >,
> = {
    get<K extends keyof TConfigs & SignalName>(
        key: K,
    ): (WidgetEmitConfig & { config: TConfigs[K] }) | undefined;
    get(key: SignalName): WidgetEmitConfig | undefined;
    set(key: SignalName, value: WidgetEmitConfig): EmitBindingMap<TConfigs>;
    has(key: SignalName): boolean;
    delete(key: SignalName): boolean;
    clear(): void;
    entries(): IterableIterator<[SignalName, WidgetEmitConfig]>;
    keys(): IterableIterator<SignalName>;
    values(): IterableIterator<WidgetEmitConfig>;
    forEach(
        callback: (
            value: WidgetEmitConfig,
            key: SignalName,
            map: EmitBindingMap<TConfigs>,
        ) => void,
    ): void;
    [Symbol.iterator](): IterableIterator<[SignalName, WidgetEmitConfig]>;
    readonly size: number;
};

export type ReceiveBindingMap<
    TConfigs extends Record<string, SignalConfig> = Record<
        string,
        SignalConfig
    >,
> = {
    get<K extends keyof TConfigs & SignalName>(
        key: K,
    ): (WidgetReceiveConfig & { config: TConfigs[K] }) | undefined;
    get(key: SignalName): WidgetReceiveConfig | undefined;
    set(
        key: SignalName,
        value: WidgetReceiveConfig,
    ): ReceiveBindingMap<TConfigs>;
    has(key: SignalName): boolean;
    delete(key: SignalName): boolean;
    clear(): void;
    entries(): IterableIterator<[SignalName, WidgetReceiveConfig]>;
    keys(): IterableIterator<SignalName>;
    values(): IterableIterator<WidgetReceiveConfig>;
    forEach(
        callback: (
            value: WidgetReceiveConfig,
            key: SignalName,
            map: ReceiveBindingMap<TConfigs>,
        ) => void,
    ): void;
    [Symbol.iterator](): IterableIterator<[SignalName, WidgetReceiveConfig]>;
    readonly size: number;
};

// ---------------------------------------------------------------------------
// Handlers
// ---------------------------------------------------------------------------

export type SignalHandler<
    TSignal extends SignalName,
    TState extends WidgetState,
    TReceiveConfig extends SignalConfig,
    TConnectionConfig extends SignalConfig,
> = (
    payload: SignalPayload<TSignal>,
    state: TState,
    config: TReceiveConfig,
    connectionConfig: TConnectionConfig,
) => void;

/**
 * One handler per received signal — no more, no less. Each handler's `config`
 * (3rd arg) is typed by that signal's general `defaults`, and `connectionConfig`
 * (4th arg) is typed by that signal's `connection.defaults`.
 */
export type SignalHandlers<
    TReceives extends readonly SignalDefinition[],
    TState extends WidgetState,
> = {
    [D in TReceives[number] as D["name"] & SignalName]: SignalHandler<
        D["name"] & SignalName,
        TState,
        SignalConfigOf<D>,
        SignalConnectionConfigOf<D>
    >;
};

/**
 * `on` is required when the widget declares `receives`, and forbidden when it
 * does not.
 */
type WidgetHandlersPart<
    TReceives extends readonly SignalDefinition[],
    TState extends WidgetState,
> = [TReceives[number]] extends [never]
    ? { on?: never }
    : { on: SignalHandlers<NoInfer<TReceives>, NoInfer<TState>> };

// ---------------------------------------------------------------------------
// Widget definition
// ---------------------------------------------------------------------------

export type WidgetDefinition<
    TState extends WidgetState = EmptyRecord,
    TEmits extends readonly SignalDefinition[] = readonly SignalDefinition[],
    TReceives extends readonly SignalDefinition[] = readonly SignalDefinition[],
> = {
    type: string;
    name: string;
    icon: LucideIcon;

    render: (props: WidgetProps) => React.JSX.Element;

    emits: TEmits;
    receives: TReceives;

    state?: TState;
} & WidgetHandlersPart<NoInfer<TReceives>, NoInfer<TState>>;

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
    on?: Partial<
        Record<
            SignalName,
            (
                // biome-ignore lint/suspicious/noExplicitAny: erased handler, narrowed by the owning definition
                payload: any,
                state: any,
                config: any,
                connectionConfig: any,
            ) => void
        >
    >;
};

// ---------------------------------------------------------------------------
// Derived helpers
// ---------------------------------------------------------------------------

export type WidgetStateOf<TDefinition extends AnyWidgetDefinition> =
    NonNullable<TDefinition["state"]>;

export type EmitConfigsOf<TDefinition extends AnyWidgetDefinition> =
    SignalConfigMap<TDefinition["emits"]>;

export type ReceiveConfigsOf<TDefinition extends AnyWidgetDefinition> =
    SignalConfigMap<TDefinition["receives"]>;

export type ReceiveConnectionConfigsOf<
    TDefinition extends AnyWidgetDefinition,
> = SignalConnectionConfigMap<TDefinition["receives"]>;

// ---------------------------------------------------------------------------
// Widget instance
// ---------------------------------------------------------------------------

export type WidgetInstance<
    TState extends WidgetState = WidgetState,
    TEmitConfigs extends Record<string, SignalConfig> = Record<
        string,
        SignalConfig
    >,
    TReceiveConfigs extends Record<string, SignalConfig> = Record<
        string,
        SignalConfig
    >,
> = {
    id: string;
    type: WidgetType;
    label: string;
    state: TState;

    emitters: EmitBindingMap<TEmitConfigs>;
    receivers: ReceiveBindingMap<TReceiveConfigs>;
};
