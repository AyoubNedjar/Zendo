import SectionHeading from '@/components/site/section-heading';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { cn } from '@/lib/utils';
import type { Faq } from '@/types/site';

export default function FaqSection({ faq, id, tone = 'cream' }: { faq: Faq; id?: string; tone?: 'cream' | 'white' }) {
    return (
        <section id={id} className={cn('scroll-mt-28 py-20 sm:py-28', tone === 'white' && 'bg-white')}>
            <div className="mx-auto max-w-3xl px-6">
                <SectionHeading title={faq.title} />

                <Accordion type="single" collapsible className="mt-12 space-y-3">
                    {faq.items.map((item, i) => (
                        <AccordionItem
                            key={item.q}
                            value={`item-${i}`}
                            className={cn(
                                'rounded-2xl border-0 px-6 ring-1 last:border-0',
                                tone === 'white' ? 'bg-cream ring-navy/5' : 'bg-white shadow-[0_18px_50px_-40px_rgba(13,27,50,0.5)] ring-navy/5',
                            )}
                        >
                            <AccordionTrigger className="py-5 text-base font-semibold text-navy hover:no-underline sm:text-lg [&>svg]:text-orange">
                                {item.q}
                            </AccordionTrigger>
                            <AccordionContent className="text-base leading-relaxed text-navy/70">{item.a}</AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </div>
        </section>
    );
}
