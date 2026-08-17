import type { Action } from "#/lib/command";
import type { Renderable } from "#/types/renderable";

declare module "#/lib/command/global" {
    interface Actions {
        drawer: {
            open: Action;
            close: Action;
            content: Action<Renderable>;
        };
    }
}
