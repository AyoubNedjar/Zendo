import { usePage } from '@inertiajs/react';
import { ArrowRight } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import type { SharedProps } from '@/types/site';

/** Short pricing reminder on the landing pages, linking to the full grid. */
export default function PricesTeaser({ title, text }: { title: string; text: string }) {
    const { translations: t, paths } = usePage<SharedProps>().props;

    return (
        <section className="px-6 py-20 sm:py-24">
            <Card className="mx-auto max-w-4xl rounded-3xl border-0 bg-white shadow-[0_30px_80px_-50px_rgba(13,27,50,0.5)] ring-1 ring-navy/5">
                <CardContent className="flex flex-col gap-6 p-8 sm:p-10 md:flex-row md:items-center md:justify-between md:gap-10">
                    <div>
                        <h2 className="text-2xl font-extrabold tracking-[-0.01em] text-navy sm:text-3xl">{title}</h2>
                        <p className="mt-3 max-w-xl text-base leading-relaxed text-navy/70">{text}</p>
                    </div>
                    <Button
                        asChild
                        variant="outline"
                        className="group h-auto shrink-0 rounded-full border-2 border-navy bg-transparent px-6 py-3 text-base font-semibold text-navy hover:bg-navy hover:text-cream"
                    >
                        <a href={`${paths.home}#tarifs`}>
                            {t.prices_link}
                            <ArrowRight className="transition-transform duration-200 group-hover:translate-x-0.5" />
                        </a>
                    </Button>
                </CardContent>
            </Card>
        </section>
    );
}
