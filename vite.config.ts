import babel, { defineRolldownBabelPreset } from "@rolldown/plugin-babel";
import tailwindcss from "@tailwindcss/vite";
import { devtools } from "@tanstack/devtools-vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const decoratorPreset = defineRolldownBabelPreset({
    preset: () => ({
        plugins: [
            ["@babel/plugin-proposal-decorators", { version: "2023-05" }],
        ],
    }),
    rolldown: {
        filter: {
            code: "@",
        },
    },
});

const config = defineConfig({
    // GitHub Pages serves this repo at /signal-graph-lab/, so all assets
    // must be prefixed with that base path.
    base: "/signal-graph-lab/",
    resolve: { tsconfigPaths: true },
    plugins: [
        devtools({ removeDevtoolsOnBuild: true }),
        tailwindcss(),
        tanstackStart({
            // SPA mode: build a static shell (_shell.html) instead of an SSR server,
            // so the app can be hosted on GitHub Pages (static-only hosting).
            spa: { enabled: true },
            // The router is mounted at /signal-graph-lab/. This sets TSS_ROUTER_BASEPATH,
            // which the client hydration code applies to the router automatically.
            router: { basepath: "/signal-graph-lab" },
        }),
        babel({
            presets: [decoratorPreset],
        }),
        react(),
    ],
});

export default config;
