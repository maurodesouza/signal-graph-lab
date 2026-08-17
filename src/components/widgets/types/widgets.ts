import type { LucideIcon } from "lucide-react";
import type React from "react";

type EventDefinition = {
    name: string;
};

export type WidgetProps = {
    id: string;
};

export type WidgetEmitConfig = {
    name: string;
    enabled: boolean;
};

export type WidgetReceiveConfig = {
    name: string;
};

export type WidgetState = Record<string, unknown>;

export type SignalHandler<TState extends WidgetState> = (
    payload: unknown,
    state: TState,
    config: Record<string, unknown>,
) => void;

export type WidgetDefinition<TState extends WidgetState = WidgetState> = {
    type: string;
    name: string;
    icon: LucideIcon;

    emits: EventDefinition[];
    receives: EventDefinition[];
    render: (props: WidgetProps) => React.JSX.Element;

    state?: TState;
    on?: Record<string, SignalHandler<TState>>;
};

export type WidgetInstance = {
    id: string;
    type: string;
    label: string;
    config: Record<string, unknown>;
    state: WidgetState;

    emitters: Map<string, WidgetEmitConfig>;
    receivers: Map<string, WidgetReceiveConfig>;
};
