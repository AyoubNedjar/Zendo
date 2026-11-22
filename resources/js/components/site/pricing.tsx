import { motion, type Variants } from 'motion/react';

import QuoteButton from '@/components/site/quote-button';
import SectionHeading from '@/components/site/section-heading';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import type { PricingContent, PricingPlan } from '@/types/site';

const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.14, delayChildren: 0.05 } },
};

const item: Variants = {
    hidden: { opacity: 0, y: 32 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 130, damping: 18 } },
};

function PlanCard({ plan, content }: { plan: PricingPlan; content: PricingContent }) {
    const featured = Boolean(plan.featured);
    const f = content.features;

    const rows = [
        { label: f.prep, value: plan.prep },
        { label: f.extra, value: plan.extra },
        { label: f.storage, value: plan.storage },
        { label: f.return, value: plan.return },
    ];

    return (
        <motion.div variants={item} className={cn('relative', featured && 'z-10 md:-translate-y-4')}>
            {featured && (
                <Badge className="absolute -top-3 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full border-0 bg-orange px-4 py-1 text-xs font-bold uppercase tracking-wide text-cream shadow-[0_10px_24px_-8px_rgba(244,125,8,0.7)] hover:bg-orange">
                    {content.badge}
                </Badge>
            )}

            <Card
                className={cn(
                    'rounded-3xl border-0',
                    featured
                        ? 'bg-navy text-cream shadow-[0_44px_100px_-44px_rgba(13,27,50,0.75)] md:py-2'
                        : 'bg-white text-navy shadow-[0_24px_70px_-44px_rgba(13,27,50,0.4)] ring-1 ring-navy/10',
                )}
            >
                <CardHeader className="p-8 pb-0">
                    <CardTitle className={cn('text-2xl font-extrabold', featured ? 'text-cream' : 'text-navy')}>{plan.name}</CardTitle>
                    <p className={cn('text-sm', featured ? 'text-cream/70' : 'text-navy/55')}>{plan.range}</p>
                </CardHeader>

                <CardContent className="p-8 pt-7">
                    <ul className="space-y-4">
                        {rows.map((row) => (
                            <li
                                key={row.label}
                                className={cn(
                                    'flex items-baseline justify-between gap-4 border-b pb-4 last:border-0 last:pb-0',
                                    featured ? 'border-cream/15' : 'border-navy/10',
                                )}
                            >
                                <span className={cn('text-sm', featured ? 'text-cream/70' : 'text-navy/65')}>{row.label}</span>
                                <span className={cn('shrink-0 whitespace-nowrap text-base font-bold', featured ? 'text-cream' : 'text-navy')}>{row.value}</span>
                            </li>
                        ))}
                    </ul>
                </CardContent>
            </Card>
        </motion.div>
    );
}

export default function Pricing({ content }: { content: PricingContent }) {
    return (
        <section id="tarifs" className="scroll-mt-28 py-20 sm:py-28">
            <div className="mx-auto max-w-6xl px-6">
                <SectionHeading title={content.title} subtitle={content.subtitle} />

                <motion.div
                    variants={container}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.2 }}
                    className="mt-16 grid gap-6 md:grid-cols-3 md:items-center"
                >
                    {content.plans.map((plan) => (
                        <PlanCard key={plan.name} plan={plan} content={content} />
                    ))}
                </motion.div>

                <p className="mx-auto mt-10 max-w-2xl text-center text-base font-medium text-navy/70">{content.footnote}</p>

                <div className="mt-8 flex justify-center">
                    <QuoteButton />
                </div>
            </div>
        </section>
    );
}
