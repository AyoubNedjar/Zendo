import { Link, usePage } from '@inertiajs/react';
import { ArrowRight, Camera, Check, Link2, Minus, Radio, ScanLine, Store, Truck, Warehouse } from 'lucide-react';
import { motion } from 'motion/react';
import type { CSSProperties } from 'react';

import BrandCube from '@/components/site/brand-cube';
import DeliveryOptions from '@/components/site/delivery-options';
import FaqSection from '@/components/site/faq-section';
import FinalCta from '@/components/site/final-cta';
import Pricing from '@/components/site/pricing';
import QuoteButton from '@/components/site/quote-button';
import SectionHeading from '@/components/site/section-heading';
import SiteLayout from '@/components/site/site-layout';
import StepsFlow from '@/components/site/steps-flow';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import type { HomeContent, SharedProps } from '@/types/site';

/** Staggered rise helper: returns the delay style for a given order index. */
function rise(step: number): CSSProperties {
    return { animationDelay: `${step * 90}ms` };
}

function Hero({ hero }: { hero: HomeContent['hero'] }) {
    return (
        <section className="mx-auto flex max-w-4xl flex-col items-center px-6 pb-28 pt-28 text-center sm:pt-36">
            <div className="zendo-rise mb-9" style={rise(1)}>
                <BrandCube className="zendo-float h-20 w-20 drop-shadow-[0_22px_28px_rgba(13,27,50,0.18)] sm:h-24 sm:w-24" />
            </div>

            <h1 className="zendo-rise text-[clamp(2.75rem,8.5vw,5.5rem)] font-extrabold leading-[0.98] tracking-[-0.03em] text-navy" style={rise(2)}>
                <span className="block">{hero.title_line_1}</span>
                <span className="block">{hero.title_line_2}</span>
            </h1>

            <p className="zendo-rise mt-7 max-w-2xl text-lg leading-relaxed text-navy/70 sm:text-xl" style={rise(3)}>
                {hero.subtitle} <span className="font-medium text-orange">{hero.subtitle_accent}</span>
            </p>

            <ul className="zendo-rise mt-9 flex flex-wrap items-center justify-center gap-3" style={rise(4)}>
                {hero.pills.map((pill) => (
                    <li key={pill}>
                        <Badge
                            variant="outline"
                            className="gap-2.5 rounded-full border-0 bg-white px-4 py-2.5 text-sm font-medium text-navy shadow-[0_8px_24px_-14px_rgba(13,27,50,0.4)] ring-1 ring-navy/5"
                        >
                            <span className="flex size-5 items-center justify-center rounded-full bg-orange">
                                <Check className="size-3.5 text-cream" strokeWidth={3} />
                            </span>
                            {pill}
                        </Badge>
                    </li>
                ))}
            </ul>

            <div className="zendo-rise mt-11 flex flex-col items-center gap-3.5 sm:flex-row" style={rise(5)}>
                <QuoteButton />
                <Button
                    asChild
                    variant="outline"
                    className="h-auto rounded-full border-2 border-navy bg-transparent px-7 py-3.5 text-base font-semibold text-navy hover:bg-navy hover:text-cream"
                >
                    <a href="#tarifs">{hero.cta_secondary}</a>
                </Button>
            </div>
        </section>
    );
}

function Included({ included }: { included: HomeContent['included'] }) {
    return (
        <section className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
            <SectionHeading title={included.title} subtitle={included.subtitle} />

            <div className="mt-12 grid gap-6 lg:grid-cols-2">
                <Card className="rounded-3xl border-0 bg-white shadow-[0_24px_70px_-40px_rgba(13,27,50,0.45)] ring-1 ring-navy/5">
                    <CardHeader className="p-8 pb-0">
                        <CardTitle className="text-lg font-bold text-navy">{included.left_title}</CardTitle>
                    </CardHeader>
                    <CardContent className="p-8 pt-6">
                        <ul className="space-y-3.5">
                            {included.left_items.map((item) => (
                                <li key={item} className="flex items-start gap-3">
                                    <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-orange">
                                        <Check className="size-3 text-cream" strokeWidth={3} />
                                    </span>
                                    <span className="text-base leading-relaxed text-navy/80">{item}</span>
                                </li>
                            ))}
                        </ul>
                    </CardContent>
                </Card>

                <Card className="rounded-3xl border-0 bg-cream shadow-none ring-1 ring-navy/10">
                    <CardHeader className="p-8 pb-0">
                        <CardTitle className="text-lg font-bold text-navy">{included.right_title}</CardTitle>
                    </CardHeader>
                    <CardContent className="p-8 pt-6">
                        <ul className="space-y-3.5">
                            {included.right_items.map((item) => (
                                <li key={item} className="flex items-start gap-3">
                                    <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border border-navy/25 text-navy">
                                        <Minus className="size-3" strokeWidth={3} />
                                    </span>
                                    <span className="text-base leading-relaxed text-navy/70">{item}</span>
                                </li>
                            ))}
                        </ul>
                    </CardContent>
                </Card>
            </div>
        </section>
    );
}

function Audience({ audience }: { audience: HomeContent['audience'] }) {
    const { paths } = usePage<SharedProps>().props;

    const cards = [
        { ...audience.tiktok, href: paths.tiktok, icon: Radio },
        { ...audience.ecommerce, href: paths.ecommerce, icon: Store },
    ];

    return (
        <section className="bg-white py-20 sm:py-28">
            <div className="mx-auto max-w-6xl px-6">
                <SectionHeading title={audience.title} subtitle={audience.subtitle} />

                <div className="mt-14 grid gap-6 md:grid-cols-2">
                    {cards.map(({ title, text, link, href, icon: Icon }, i) => (
                        <motion.div
                            key={href}
                            initial={{ opacity: 0, y: 28 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.4 }}
                            transition={{ type: 'spring', stiffness: 130, damping: 18, delay: i * 0.12 }}
                        >
                            <Link href={href} className="group block h-full">
                                <Card className="flex h-full flex-col rounded-3xl border-0 bg-cream shadow-none ring-1 ring-navy/5 transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_30px_70px_-40px_rgba(13,27,50,0.5)]">
                                    <CardHeader className="p-8 pb-0">
                                        <span className="flex size-12 items-center justify-center rounded-2xl bg-navy text-cream">
                                            <Icon className="size-6" strokeWidth={1.75} />
                                        </span>
                                        <CardTitle className="pt-5 text-2xl font-extrabold text-navy">{title}</CardTitle>
                                    </CardHeader>
                                    <CardContent className="flex-1 p-8 pt-3">
                                        <p className="text-base leading-relaxed text-navy/70">{text}</p>
                                    </CardContent>
                                    <CardFooter className="p-8 pt-0">
                                        <span className="inline-flex items-center gap-2 text-base font-semibold text-orange">
                                            {link}
                                            <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
                                        </span>
                                    </CardFooter>
                                </Card>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

function Team({ team }: { team: HomeContent['team'] }) {
    return (
        <section className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
            <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
                <div>
                    <SectionHeading title={team.title} align="left" />
                    <p className="mt-6 text-lg leading-relaxed text-navy/70">{team.text}</p>
                    <p className="mt-4 text-lg font-semibold leading-relaxed text-navy">{team.closing}</p>

                    <Separator className="my-8 bg-navy/10" />

                    <ul className="grid gap-3 sm:grid-cols-2">
                        {team.facts.map((fact) => (
                            <li key={fact} className="flex items-start gap-2.5 text-sm leading-relaxed text-navy/65">
                                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-orange" aria-hidden="true" />
                                {fact}
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Photo slots: replaced by WebP photos once taken (alt texts are ready). */}
                <div className="grid grid-cols-2 gap-4">
                    {team.photos.map((photo, i) => (
                        <div
                            key={photo.placeholder}
                            role="img"
                            aria-label={photo.alt}
                            className={
                                'flex aspect-[3/4] flex-col items-center justify-center gap-3 rounded-3xl border-2 border-dashed border-navy/15 bg-white p-4 text-center ' +
                                (i === 1 ? 'mt-10' : '')
                            }
                        >
                            <Camera className="size-8 text-navy/30" strokeWidth={1.5} />
                            <span className="text-sm font-medium text-navy/45">{photo.placeholder}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default function Home({ content }: { content: HomeContent }) {
    return (
        <SiteLayout meta={content.meta}>
            {/* 1. Hero */}
            <Hero hero={content.hero} />

            {/* 2. Le problème */}
            <section className="mx-auto max-w-3xl px-6 py-20 text-center sm:py-24">
                <SectionHeading title={content.problem.title} subtitle={content.problem.text} />
            </section>

            {/* 3. Méthode */}
            <StepsFlow
                id="methode"
                title={content.method.title}
                subtitle={content.method.subtitle}
                steps={content.method.steps}
                icons={[Link2, Warehouse, ScanLine, Truck]}
            />

            {/* 4. Ce qui est compris */}
            <Included included={content.included} />

            {/* 5. Livraison */}
            <DeliveryOptions content={content.delivery} />

            {/* 6. Tarifs */}
            <Pricing content={content.pricing} />

            {/* 7. Pour qui */}
            <Audience audience={content.audience} />

            {/* 8. Qui est derrière Zendo */}
            <Team team={content.team} />

            {/* 9. FAQ */}
            <FaqSection id="faq" faq={content.faq} tone="white" />

            {/* 10. Appel final */}
            <FinalCta title={content.final.title} text={content.final.text} />
        </SiteLayout>
    );
}
