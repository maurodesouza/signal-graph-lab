import { createFileRoute } from "@tanstack/react-router";
import { WidgetsForm } from "#/components/widgets-form";
import { WidgetsRender } from "#/components/widgets-render";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
    return (
        <div className="p-8">
            <h1 className="text-4xl font-bold">Welcome to TanStack Start</h1>
            <WidgetsForm />
            <WidgetsRender />
        </div>
    );
}
