import type React from "react";

type EventDefinition = {
    name: string;
};

export type WidgetProps = {
    id: string;
};

export type WidgetDefinition = {
    type: string;
    name: string;

    emits: EventDefinition[];
    receives: EventDefinition[];
    render: (props: WidgetProps) => React.JSX.Element;
};

export type WidgetInstance = {
    id: string;
    type: string;
    config: Record<string, unknown>;

    emitters: string[];
    receivers: string[];
};
