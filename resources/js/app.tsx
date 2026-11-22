import '../css/app.css';

import { createInertiaApp } from '@inertiajs/react';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import { createRoot } from 'react-dom/client';
import { route as routeFn } from 'ziggy-js';
import { initializeTheme } from './hooks/use-appearance';

declare global {
    const route: typeof routeFn;
}

const appName = import.meta.env.VITE_APP_NAME || 'Laravel';

// The public site is light only. The system theme applies to the client area.
const PUBLIC_PAGES = ['home', 'tiktok-shop', 'ecommerce', 'quote', 'legal', 'error'];

createInertiaApp({
    // Page titles are written in full in the translation files.
    title: (title) => title || appName,
    resolve: (name) => resolvePageComponent(`./pages/${name}.tsx`, import.meta.glob('./pages/**/*.tsx')),
    setup({ el, App, props }) {
        if (!PUBLIC_PAGES.includes(props.initialPage.component)) {
            initializeTheme();
        }

        const root = createRoot(el);

        root.render(<App {...props} />);
    },
    progress: {
        color: '#F47D08',
    },
});
