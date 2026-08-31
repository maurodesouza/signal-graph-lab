import { createFileRoute } from "@tanstack/react-router";
import { DrawerHandle } from "#/components/handles/drawer/drawer-handle";
import { WidgetsRender } from "#/components/widgets-render";
import { WidgetsSidebar } from "#/components/widgets-sidebar/widgets-sidebar";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
    return (
        <div className="flex h-screen w-full">
            <WidgetsSidebar />

            <div className="flex min-w-0 flex-1 flex-col">
                <header className="border-b border-gray-200 px-6 py-4">
                    <h1 className="text-2xl font-bold text-gray-900">
                        Signal Graph Lab
                    </h1>
                </header>

                <WidgetsRender />
            </div>

            <DrawerHandle />
        </div>
    );
}
