import { Clock, MapPinOff, PackageSearch, ScanLine, ShoppingBag, Warehouse } from 'lucide-react';
import { motion } from 'motion/react';

import DeliveryOptions from '@/components/site/delivery-options';
import FaqSection from '@/components/site/faq-section';
import FinalCta from '@/components/site/final-cta';
import LandingHero from '@/components/site/landing-hero';
import PricesTeaser from '@/components/site/prices-teaser';
import SiteLayout from '@/components/site/site-layout';
import StepsFlow from '@/components/site/steps-flow';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import type { TiktokContent, TitledText } from '@/types/site';

/** Decorative only: a burst of orders during a live, then calm for days. */
const SPIKE = [6, 8, 7, 62, 100, 88, 54, 22, 9, 5, 4, 5, 4, 6, 4, 5];

function LiveSpike() {
    return (
        <div className="flex h-24 items-end gap-1.5" aria-hidden="true">
            {SPIKE.map((height, i) => (
                <motion.span
                    key={i}
                    initial={{ scaleY: 0 }}
                    whileInView={{ scaleY: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: 'spring', stiffness: 120, damping: 16, delay: 0.2 + i * 0.045 }}
                    style={{ height: `${height}%` }}
                    className={cn('w-full origin-bottom rounded-t-md', height > 40 ? 'bg-orange' : 'bg-cream/25')}
                />
            ))}
        </div>
    );
}

function PointCard({ point, icon: Icon, featured, index }: { point: TitledText; icon: typeof Clock; featured?: boolean; index: number }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ type: 'spring', stiffness: 130, damping: 18, delay: index * 0.12 }}
            className={cn(featured && 'lg:-translate-y-4')}
        >
            <Card
                className={cn(
                    'flex h-full flex-col rounded-3xl border-0',
                    featured ? 'bg-navy text-cream shadow-[0_44px_100px_-44px_rgba(13,27,50,0.75)]' : 'bg-cream shadow-none ring-1 ring-navy/5',
                )}
            >
                <CardHeader className="p-8 pb-0">
                    {featured ? (
                        <LiveSpike />
                    ) : (
                        <span className="flex size-12 items-center justify-center rounded-2xl bg-navy text-cream">
                            <Icon className="size-6" strokeWidth={1.75} />
                        </span>
                    )}
                    <CardTitle className={cn('pt-6 text-2xl font-extrabold leading-tight', featured ? 'text-cream' : 'text-navy')}>{point.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-1 flex-col p-8 pt-4">
                    <p className={cn('text-base leading-relaxed', featured ? 'text-cream/75' : 'text-navy/70')}>{point.text}</p>
                    {point.note && <p className={cn('mt-auto pt-5 text-sm', featured ? 'font-medium text-orange' : 'text-navy/50')}>{point.note}</p>}
                </CardContent>
            </Card>
        </motion.div>
    );
}

export default function TiktokShop({ content }: { content: TiktokContent }) {
    const [noWarehouse, lives, delay] = content.points;

    return (
        <SiteLayout meta={content.meta}>
            <LandingHero hero={content.hero} />

            {/* 1 to 3: the three arguments */}
            <section className="bg-white py-20 sm:py-28">
                <div className="mx-auto grid max-w-6xl gap-6 px-6 lg:grid-cols-3 lg:items-stretch">
                    <PointCard point={noWarehouse} icon={MapPinOff} index={0} />
                    <PointCard point={lives} icon={Clock} featured index={1} />
                    <PointCard point={delay} icon={Clock} index={2} />
                </div>
            </section>

            {/* 4. Comment ça marche avec TikTok Shop */}
            <StepsFlow title={content.steps.title} steps={content.steps.items} icons={[Warehouse, ShoppingBag, ScanLine, PackageSearch]} tone="cream" />

            {/* 5. Point relais ou domicile */}
            <DeliveryOptions content={content.delivery} />

            {/* 6. Les mêmes prix */}
            <PricesTeaser title={content.prices.title} text={content.prices.text} />

            {/* 7. FAQ */}
            <FaqSection faq={content.faq} tone="white" />

            {/* 8. Appel final */}
            <FinalCta title={content.final.title} text={content.final.text} />
        </SiteLayout>
    );
}
