import { motion } from 'motion/react';

import BrandCube from '@/components/site/brand-cube';
import QuoteButton from '@/components/site/quote-button';

/** Closing call to action, the last block before the footer. */
export default function FinalCta({ title, text }: { title: string; text: string }) {
    return (
        <section className="px-4 py-20 sm:px-6 sm:py-28">
            <motion.div
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ type: 'spring', stiffness: 110, damping: 20 }}
                className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-navy px-6 py-16 text-center sm:px-12 sm:py-20"
            >
                <BrandCube className="pointer-events-none absolute -right-6 -top-8 h-36 w-36 rotate-12 opacity-90 sm:right-10 sm:top-auto sm:bottom-[-2.5rem] sm:h-44 sm:w-44" />

                <h2 className="relative mx-auto max-w-2xl text-[clamp(1.9rem,4.5vw,3rem)] font-extrabold leading-tight tracking-[-0.02em] text-cream">
                    {title}
                </h2>
                <p className="relative mx-auto mt-5 max-w-xl text-lg leading-relaxed text-cream/75">{text}</p>
                <div className="relative mt-9 flex justify-center">
                    <QuoteButton />
                </div>
            </motion.div>
        </section>
    );
}
