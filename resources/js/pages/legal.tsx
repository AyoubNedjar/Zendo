import SiteLayout from '@/components/site/site-layout';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import type { LegalDocument } from '@/types/site';

/** Mentions légales, confidentialité and conditions share this template. */
export default function Legal({ content, updated }: { content: LegalDocument; updated: string }) {
    return (
        <SiteLayout meta={content.meta}>
            <div className="mx-auto max-w-3xl px-6 pb-28 pt-32 lg:pt-40">
                <h1 className="text-[clamp(2.25rem,5vw,3.25rem)] font-extrabold leading-[1.05] tracking-[-0.02em] text-navy">{content.title}</h1>
                <p className="mt-4 text-sm text-navy/50">{updated}</p>

                <Card className="mt-10 rounded-3xl border-0 bg-white shadow-[0_30px_80px_-50px_rgba(13,27,50,0.45)] ring-1 ring-navy/5">
                    <CardContent className="p-8 sm:p-10">
                        {content.sections.map((section, i) => (
                            <section key={section.title}>
                                {i > 0 && <Separator className="my-8 bg-navy/10" />}
                                <h2 className="text-xl font-bold text-navy">{section.title}</h2>
                                <div className="mt-3 space-y-2">
                                    {section.body.map((paragraph) => (
                                        <p key={paragraph} className="text-base leading-relaxed text-navy/70">
                                            {paragraph}
                                        </p>
                                    ))}
                                </div>
                            </section>
                        ))}
                    </CardContent>
                </Card>
            </div>
        </SiteLayout>
    );
}
