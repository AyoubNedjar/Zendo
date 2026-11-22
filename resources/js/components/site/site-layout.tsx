import { Head, usePage } from '@inertiajs/react';
import type { ReactNode } from 'react';

import SiteFooter from '@/components/site/site-footer';
import SiteHeader from '@/components/site/site-header';
import type { Meta, SharedProps } from '@/types/site';

/** Shell of every public page: SEO head, fixed header, footer. */
export default function SiteLayout({ meta, noindex = false, children }: { meta: Meta; noindex?: boolean; children: ReactNode }) {
    const { locale } = usePage<SharedProps>().props;

    return (
        <>
            <Head title={meta.title}>
                <meta name="description" content={meta.description} />
                <meta property="og:type" content="website" />
                <meta property="og:title" content={meta.title} />
                <meta property="og:description" content={meta.description} />
                <meta property="og:locale" content={locale === 'nl' ? 'nl_BE' : 'fr_BE'} />
                {noindex && <meta name="robots" content="noindex" />}
            </Head>

            <div className="relative flex min-h-screen flex-col overflow-x-hidden bg-cream font-sans text-navy antialiased selection:bg-navy selection:text-cream">
                <SiteHeader />
                <main className="flex-1">{children}</main>
                <SiteFooter />
            </div>
        </>
    );
}
