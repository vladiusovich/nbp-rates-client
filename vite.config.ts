/// <reference types="vitest/config" />
import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import svgr from 'vite-plugin-svgr';

const src = (path: string) => fileURLToPath(new URL(`./src/${path}`, import.meta.url));

export default defineConfig({
    plugins: [
        react(),
        svgr({
            svgrOptions: {
                svgoConfig: {
                    plugins: [
                        {
                            name: 'preset-default',
                            params: { overrides: { removeViewBox: false } },
                        },
                    ],
                },
            },
        }),
    ],
    resolve: {
        alias: {
            '@ui': src('components/uiKit'),
            '@api': src('api'),
            '@type': src('types'),
            '@hook': src('hooks'),
            '@styles': src('styles'),
            '@typography': src('styles/typography/index'),
            '@mixins': src('styles/typography/Typography.styled'),
            '@helpers': src('helpers'),
            '@common': src('components/common'),
            '@device': src('styles/media/device'),
            '@resources': src('resources'),
            '@config': src('config/appConfig'),
        },
    },
    server: {
        port: 5555,
    },
    preview: {
        port: 5555,
    },
    build: {
        outDir: 'build',
    },
    test: {
        globals: true,
        environment: 'node',
    },
});
