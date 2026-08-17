import { actions } from "#/lib/command";
import { twx } from "#/utils/tailwind";

const Container = twx.div`flex flex-col h-full w-full border-l border-r border-gray-400 bg-white`;

const Header = twx.div`flex items-center justify-between p-4 border-b border-gray-400`;

const Title = twx.h2`text-base font-semibold text-gray-900`;

const CloseButton = twx.button`text-xl leading-none text-gray-500 hover:text-gray-900 p-1 rounded hover:bg-gray-100 transition-colors`;

function Close() {
    return (
        <CloseButton
            type="button"
            onClick={() => actions.drawer.close()}
            aria-label="Close"
        >
            ×
        </CloseButton>
    );
}

const Content = twx.div`flex-1 min-h-0 overflow-auto p-4 flex flex-col gap-4`;

const Divider = twx.div`h-px w-full bg-gray-200`;

export const Drawer = {
    Container,
    Header,
    Title,
    Close,
    Content,
    Divider,
};
