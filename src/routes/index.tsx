import { createFileRoute } from "@tanstack/react-router";
import { DrawerHandle } from "#/components/handles/drawer/drawer-handle";
import { WidgetsForm } from "#/components/widgets-form";
import { WidgetsRender } from "#/components/widgets-render";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
    return (
        <div className="flex h-screen">
            <div className="p-8 flex flex-col gap-4 w-full">
                <h1 className="text-4xl font-bold">Signal Graph Lab</h1>
                <WidgetsForm />
                <WidgetsRender />
            </div>

            <DrawerHandle />
        </div>
    );
}
