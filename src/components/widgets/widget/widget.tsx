import { Trash2 } from "lucide-react";
import type React from "react";
import { createContext, useContext, useState } from "react";
import { Button } from "#/components/ui/button";
import { actions } from "#/lib/command";
import { signalGraphStore } from "#/stores/signal-graph-store";
import { twx } from "#/utils/tailwind";
import { ConfigPanel } from "../config-panel";
import { getWidgetDefinition } from "../widgets";

type WidgetContexteState = {
    id: string;
};

const WidgetContext = createContext<WidgetContexteState>(
    {} as WidgetContexteState,
);

function useWidget() {
    const context = useContext(WidgetContext);
    if (!context)
        throw new Error(
            "[use-widget]: use-widget must be used inside of widget provider",
        );
    return context;
}

type WidgetProviderProps = {
    id: string;
};

function WidgetProvider(props: React.PropsWithChildren<WidgetProviderProps>) {
    const [id] = useState(props.id);

    return (
        <WidgetContext.Provider value={{ id }}>
            {props.children}
        </WidgetContext.Provider>
    );
}

const Container = twx.div`flex flex-col w-full h-full rounded-md border border-gray-400 bg-white overflow-hidden`;

const Header = twx.div`flex items-center justify-between gap-2 p-2 border-b border-gray-400 bg-gray-50`;

const View = twx.div`flex flex-col w-full h-full`;

const Centered = twx.div`flex items-center justify-center w-full h-full`;

function EditButton() {
    const { id } = useWidget();

    function handleClick() {
        actions.widgets.activate(id);
        actions.drawer.content(() => <ConfigPanel />);
        actions.drawer.open();
    }

    return (
        <Button variant="ghost" size="sm" onClick={handleClick}>
            Edit
        </Button>
    );
}

function RemoveButton() {
    const { id } = useWidget();

    function handleClick() {
        actions.widgets.remove({ id });
    }

    return (
        <Button
            variant="ghost"
            size="icon-sm"
            onClick={handleClick}
            aria-label="Remove widget"
        >
            <Trash2 size={14} />
        </Button>
    );
}

function Icon({ size = 16 }: { size?: number }) {
    const { id } = useWidget();
    const widget = signalGraphStore.$widgetsMap.byId[id];
    const IconComponent = widget ? getWidgetDefinition(widget.type).icon : null;
    if (!IconComponent) return null;
    return <IconComponent size={size} />;
}

export const Widget = {
    Provider: WidgetProvider,
    Container,
    Header,
    View,
    Centered,
    Icon,

    Actions: {
        Edit: EditButton,
        Remove: RemoveButton,
    },
};
