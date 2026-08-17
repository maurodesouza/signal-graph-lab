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

export type WidgetDefinition = {
    type: string;
    name: string;
    icon: LucideIcon;

    emits: EventDefinition[];
    receives: EventDefinition[];
    render: (props: WidgetProps) => React.JSX.Element;
};

export type WidgetInstance = {
    id: string;
    type: string;
    label: string;
    config: Record<string, unknown>;

    emitters: Map<string, WidgetEmitConfig>;
    receivers: Map<string, WidgetReceiveConfig>;
};
