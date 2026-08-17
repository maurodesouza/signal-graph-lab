import { counterDefinition } from "./counter/counter-definition";
import { decrementDefinition } from "./decrement/decrement-definition";
import { incrementDefinition } from "./increment/increment-definition";
import type { WidgetDefinition } from "./types/widgets";

export const widgetsMap: Record<string, WidgetDefinition> = {
    counter: counterDefinition as unknown as WidgetDefinition,
    increment: incrementDefinition,
    decrement: decrementDefinition,
};
