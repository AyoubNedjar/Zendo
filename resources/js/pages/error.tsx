import { Link, usePage } from '@inertiajs/react';

import BrandCube from '@/components/site/brand-cube';
import QuoteButton from '@/components/site/quote-button';
import SiteLayout from '@/components/site/site-layout';
import { Button } from '@/components/ui/button';
import type { SharedProps } from '@/types/site';

export default function ErrorPage({ status }: { status: 404 | 500 | 503 }) {
    const { translations: t, paths } = usePage<SharedProps>().props;
    const copy = t.errors[String(status) as '404' | '500' | '503'] ?? t.errors['404'];

    return (
        <SiteLayout meta={{ title: `${copy.title} | Zendo`, description: copy.text }} noindex>
            <section className="mx-auto flex max-w-2xl flex-col items-center px-6 pb-28 pt-36 text-center sm:pt-44">
                <BrandCube className="zendo-float h-20 w-20 -rotate-12 drop-shadow-[0_22px_28px_rgba(13,27,50,0.18)]" />
                <p className="mt-8 text-sm font-bold tracking-[0.2em] text-orange">{status}</p>
                <h1 className="mt-3 text-[clamp(2.1rem,5.5vw,3.5rem)] font-extrabold leading-[1.05] tracking-[-0.02em] text-navy">{copy.title}</h1>
                <p className="mt-5 max-w-lg text-lg leading-relaxed text-navy/70">{copy.text}</p>

                <div className="mt-10 flex flex-col items-center gap-3.5 sm:flex-row">
                    <QuoteButton />
                    <Button asChild variant="link" className="text-base font-semibold text-navy">
                        <Link href={paths.home}>{t.errors.home}</Link>
                    </Button>
                </div>
            </section>
        </SiteLayout>
    );
}
