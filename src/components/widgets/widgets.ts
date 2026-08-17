import { chartDefinition } from "./chart/chart-definition";
import { counterDefinition } from "./counter/counter-definition";
import { decrementDefinition } from "./decrement/decrement-definition";
import { divideDefinition } from "./divide/divide-definition";
import { incrementDefinition } from "./increment/increment-definition";
import { multiplyDefinition } from "./multiply/multiply-definition";
import { roundDefinition } from "./round/round-definition";
import type { AnyWidgetDefinition } from "./types/widgets";

export const widgetsMap = {
    counter: counterDefinition,
    increment: incrementDefinition,
    decrement: decrementDefinition,
    multiply: multiplyDefinition,
    divide: divideDefinition,
    round: roundDefinition,
    chart: chartDefinition,
} satisfies Record<string, AnyWidgetDefinition>;

export type WidgetType = keyof typeof widgetsMap;

export type WidgetDefinitionOf<TType extends WidgetType> =
    (typeof widgetsMap)[TType];

export function isWidgetType(type: string): type is WidgetType {
    return type in widgetsMap;
}

/**
 * Type-erased lookup for code that dispatches over any widget. Concrete
 * per-widget types stay available through `widgetsMap` / `WidgetDefinitionOf`.
 */
export function getWidgetDefinition(type: WidgetType): AnyWidgetDefinition {
    return widgetsMap[type];
}
