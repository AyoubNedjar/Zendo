import { ArrowDown, Boxes, CircleCheck, PackageOpen, PlugZap, ScanSearch, Warehouse } from 'lucide-react';
import { motion, type Variants } from 'motion/react';

import DeliveryOptions from '@/components/site/delivery-options';
import FaqSection from '@/components/site/faq-section';
import FinalCta from '@/components/site/final-cta';
import LandingHero from '@/components/site/landing-hero';
import PricesTeaser from '@/components/site/prices-teaser';
import SiteLayout from '@/components/site/site-layout';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { EcommerceContent, TitledText } from '@/types/site';

const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};

const item: Variants = {
    hidden: { opacity: 0, y: 18 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 150, damping: 18 } },
};

function TextBlock({ block, icon: Icon }: { block: TitledText; icon: typeof Boxes }) {
    return (
        <div>
            <span className="flex size-12 items-center justify-center rounded-2xl bg-navy text-cream">
                <Icon className="size-6" strokeWidth={1.75} />
            </span>
            <h2 className="mt-5 text-[clamp(1.6rem,3.2vw,2.25rem)] font-extrabold leading-tight tracking-[-0.02em] text-navy">{block.title}</h2>
            <p className="mt-4 text-lg leading-relaxed text-navy/70">{block.text}</p>
            {block.note && <p className="mt-4 text-sm text-navy/50">{block.note}</p>}
        </div>
    );
}

/** Every sales channel feeds the same single stock. */
function ChannelsVisual({ channels, label }: { channels: string[]; label: string }) {
    return (
        <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.4 }}
            className="flex flex-col items-center rounded-[2rem] bg-cream p-8 ring-1 ring-navy/5 sm:p-10"
            aria-hidden="true"
        >
            <div className="flex flex-wrap justify-center gap-2.5">
                {channels.map((channel) => (
                    <motion.div key={channel} variants={item}>
                        <Badge
                            variant="outline"
                            className="rounded-full border-0 bg-white px-4 py-2 text-sm font-semibold text-navy shadow-[0_8px_24px_-14px_rgba(13,27,50,0.4)] ring-1 ring-navy/5"
                        >
                            {channel}
                        </Badge>
                    </motion.div>
                ))}
            </div>

            <motion.div variants={item} className="my-5 flex flex-col items-center text-navy/30">
                <span className="h-8 w-[2px] rounded-full bg-navy/15" />
                <ArrowDown className="size-5" strokeWidth={2.5} />
            </motion.div>

            <motion.div
                variants={item}
                className="flex w-full max-w-xs items-center justify-center gap-3 rounded-2xl bg-navy px-6 py-5 text-cream shadow-[0_30px_70px_-36px_rgba(13,27,50,0.8)]"
            >
                <Warehouse className="size-6 text-orange" strokeWidth={1.75} />
                <span className="text-base font-bold">{label}</span>
            </motion.div>
        </motion.div>
    );
}

/** What happens to a returned parcel, step by step. */
function ReturnsFlow({ flow }: { flow: string[] }) {
    const icons = [PackageOpen, ScanSearch, CircleCheck];

    return (
        <motion.ol
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.4 }}
            className="relative space-y-4 rounded-[2rem] bg-white p-8 ring-1 ring-navy/5 sm:p-10"
        >
            {flow.map((step, i) => {
                const Icon = icons[i] ?? CircleCheck;
                const last = i === flow.length - 1;
                return (
                    <motion.li key={step} variants={item} className="relative flex items-center gap-4">
                        {!last && <span className="absolute left-6 top-12 h-4 w-[2px] -translate-x-1/2 bg-navy/15" aria-hidden="true" />}
                        <span
                            className={
                                'flex size-12 shrink-0 items-center justify-center rounded-2xl ' + (last ? 'bg-orange text-cream' : 'bg-cream text-navy')
                            }
                        >
                            <Icon className="size-6" strokeWidth={1.75} />
                        </span>
                        <span className="text-base font-semibold text-navy sm:text-lg">{step}</span>
                    </motion.li>
                );
            })}
        </motion.ol>
    );
}

export default function Ecommerce({ content }: { content: EcommerceContent }) {
    return (
        <SiteLayout meta={content.meta}>
            <LandingHero hero={content.hero} />

            {/* 1 and 2. Connectez votre boutique, un seul stock */}
            <section className="bg-white py-20 sm:py-28">
                <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-20">
                    <div className="space-y-12">
                        <TextBlock block={content.connect} icon={PlugZap} />
                        <TextBlock block={content.stock} icon={Boxes} />
                    </div>
                    <ChannelsVisual channels={content.stock.channels} label={content.stock.label} />
                </div>
            </section>

            {/* 3. Les retours, gérés */}
            <section className="py-20 sm:py-28">
                <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-20">
                    <div className="lg:order-2">
                        <TextBlock block={content.returns} icon={PackageOpen} />
                    </div>
                    <ReturnsFlow flow={content.returns.flow} />
                </div>
            </section>

            {/* 4. Point relais ou domicile */}
            <DeliveryOptions content={content.delivery} />

            {/* 5. Commandes vers des revendeurs */}
            <section className="px-6 pt-20 sm:pt-24">
                <Card className="mx-auto max-w-4xl rounded-3xl border-0 bg-navy text-cream shadow-[0_40px_90px_-50px_rgba(13,27,50,0.8)]">
                    <CardHeader className="flex-row items-center gap-4 space-y-0 p-8 pb-0 sm:p-10 sm:pb-0">
                        <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-orange text-cream">
                            <Boxes className="size-6" strokeWidth={1.75} />
                        </span>
                        <CardTitle className="text-2xl font-extrabold text-cream sm:text-3xl">{content.b2b.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="p-8 pt-5 sm:p-10 sm:pt-5">
                        <p className="text-base leading-relaxed text-cream/75 sm:text-lg">{content.b2b.text}</p>
                        {content.b2b.note && <p className="mt-4 text-sm font-medium text-orange">{content.b2b.note}</p>}
                    </CardContent>
                </Card>
            </section>

            {/* 6. Les mêmes prix */}
            <PricesTeaser title={content.prices.title} text={content.prices.text} />

            {/* 7. FAQ */}
            <FaqSection faq={content.faq} tone="white" />

            {/* 8. Appel final */}
            <FinalCta title={content.final.title} text={content.final.text} />
        </SiteLayout>
    );
}
