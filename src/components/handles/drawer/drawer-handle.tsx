import { useEffect, useState } from "react";
import { FlexibleRender } from "#/components/flexible-render";
import { command } from "#/lib/command";
import type { Renderable } from "#/types/renderable";
import { cn } from "#/utils/tailwind";

export function DrawerHandle() {
    const [isOpen, setIsOpen] = useState(true);
    const [Drawer, setDrawer] = useState<Renderable>();

    function handleOpen() {
        setIsOpen(true);
    }

    function handleClose() {
        setIsOpen(false);
    }

    async function handleSetContent(drawer: Renderable) {
        setDrawer(drawer);
    }

    useEffect(() => {
        const disposes = [
            command.handle("drawer.open", handleOpen),
            command.handle("drawer.close", handleClose),
            command.handle("drawer.content", handleSetContent),
        ];

        return () => {
            for (const d of disposes) d();
        };
    }, []);

    return (
        <div
            className={cn(
                "h-full min-w-0 overflow-hidden transition-all duration-300 ease-in-out",
                isOpen ? "w-80 opacity-100" : "w-0 opacity-0",
            )}
        >
            <FlexibleRender render={Drawer} />
        </div>
    );
}
