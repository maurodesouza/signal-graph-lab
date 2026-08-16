import type { Renderable } from "#/types/rendarable";

type EventDefinition = {
    name: string;
};

export type WidgetDefinition = {
    type: string;
    name: string;

    emits: EventDefinition[];
    receives: EventDefinition[];
    render: Renderable;
};
