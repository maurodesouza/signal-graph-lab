/**
 * Global signal contract.
 *
 * A signal is the wire between two widgets, so its payload has to mean the same
 * thing on both ends. Each signal is declared exactly once — by the widget that
 * emits it — through module augmentation:
 *
 * ```ts
 * declare module "#/components/widgets/types/signals" {
 *     interface Signals {
 *         "customer:selected": { customerId: number };
 *     }
 * }
 * ```
 *
 * Receivers only reference the name and get the payload type for free.
 * Use `undefined` for signals that carry no payload.
 */
// biome-ignore lint/suspicious/noEmptyInterface: augmented by widget definitions
export interface Signals {}

export type SignalName = keyof Signals & string;

export type SignalPayload<TSignal extends SignalName> = Signals[TSignal];

/**
 * Makes `payload` optional for signals declared as `undefined`, required otherwise.
 */
export type SignalPayloadArg<TSignal extends SignalName> = [
    SignalPayload<TSignal>,
] extends [undefined]
    ? { payload?: undefined }
    : { payload: SignalPayload<TSignal> };
