import { Check } from 'lucide-react';
import { motion } from 'motion/react';

import QuoteButton from '@/components/site/quote-button';
import { Badge } from '@/components/ui/badge';
import type { LandingHero as LandingHeroContent } from '@/types/site';

/** Opening block of the TikTok Shop and E-commerce pages. */
export default function LandingHero({ hero }: { hero: LandingHeroContent }) {
    return (
        <section className="px-6 pb-20 pt-32 sm:pb-24 sm:pt-40">
            <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ type: 'spring', stiffness: 110, damping: 20 }}
                className="mx-auto flex max-w-4xl flex-col items-center text-center"
            >
                <Badge className="rounded-full border-0 bg-navy px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-cream hover:bg-navy">
                    {hero.eyebrow}
                </Badge>

                <h1 className="mt-7 text-[clamp(2.4rem,6.5vw,4.25rem)] font-extrabold leading-[1.02] tracking-[-0.03em] text-navy">{hero.title}</h1>

                <p className="mt-7 max-w-2xl text-lg leading-relaxed text-navy/70 sm:text-xl">{hero.intro}</p>

                <ul className="mt-9 flex flex-wrap items-center justify-center gap-3">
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

                <div className="mt-11">
                    <QuoteButton />
                </div>
            </motion.div>
        </section>
    );
}
