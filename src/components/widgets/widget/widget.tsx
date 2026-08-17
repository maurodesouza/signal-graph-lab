import type React from "react";
import { createContext, useContext } from "react";
import { twx } from "#/utils/tailwind";

type WidgetContexteState = {};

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

function WidgetProvider(props: React.PropsWithChildren) {
    return (
        <WidgetContext.Provider value={{}}>
            {props.children}
        </WidgetContext.Provider>
    );
}

const Container = twx.div`flex flex-col w-full aspect-video rounded-md border border-gray-400`;

const Header = twx.div`flex items-center justify-between p-2 border-b border-gray-400`;

const View = twx.div`flex flex-col w-full h-full`;

const Centered = twx.div`flex items-center justify-center w-full h-full`;

export const Widget = {
    Provider: WidgetProvider,
    Container,
    Header,
    View,
    Centered,
};
