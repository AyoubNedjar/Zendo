import { ArrowRight, type LucideIcon } from 'lucide-react';
import { motion, type Variants } from 'motion/react';
import { Fragment } from 'react';

import SectionHeading from '@/components/site/section-heading';
import { cn } from '@/lib/utils';

interface Step {
    title?: string;
    text: string;
}

const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.14, delayChildren: 0.05 } },
};

const item: Variants = {
    hidden: { opacity: 0, y: 28 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 140, damping: 18 } },
};

/** Flow arrow between two steps, with a small orange dot gliding along it. */
function FlowArrow() {
    return (
        <motion.div variants={item} className="flex items-center justify-center lg:w-14 lg:shrink-0 lg:self-start lg:pt-[3.25rem]">
            <div className="relative hidden h-4 w-full items-center lg:flex">
                <div className="h-[2px] w-full rounded-full bg-navy/15" />
                <ArrowRight className="absolute -right-1 size-4 text-navy/40" strokeWidth={2.5} aria-hidden="true" />
                <motion.span
                    className="absolute top-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange"
                    animate={{ left: ['0%', '100%'], opacity: [0, 1, 1, 0] }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut', repeatDelay: 0.6 }}
                />
            </div>
            <ArrowRight className="size-5 rotate-90 text-navy/40 lg:hidden" strokeWidth={2.5} aria-hidden="true" />
        </motion.div>
    );
}

function StepColumn({ step, index, icon: Icon }: { step: Step; index: number; icon: LucideIcon }) {
    return (
        <motion.li variants={item} className="flex-1">
            <span className="block text-sm font-bold tracking-wide text-orange">{String(index + 1).padStart(2, '0')}</span>
            <motion.div whileHover={{ scale: 1.08 }} transition={{ type: 'spring', stiffness: 300, damping: 15 }} className="mt-3 inline-flex text-navy">
                <Icon className="size-12" strokeWidth={1.75} aria-hidden="true" />
            </motion.div>
            {step.title ? (
                <>
                    <h3 className="mt-6 text-xl font-bold leading-snug text-navy">{step.title}</h3>
                    <p className="mt-3 text-base leading-relaxed text-navy/65">{step.text}</p>
                </>
            ) : (
                <p className="mt-6 text-lg font-semibold leading-snug text-navy">{step.text}</p>
            )}
        </motion.li>
    );
}

/** Numbered steps laid out as an editorial flow: icon, title, text, arrows between. */
export default function StepsFlow({
    id,
    title,
    subtitle,
    steps,
    icons,
    tone = 'white',
}: {
    id?: string;
    title: string;
    subtitle?: string;
    steps: Step[];
    icons: LucideIcon[];
    tone?: 'white' | 'cream';
}) {
    return (
        <section id={id} className={cn('scroll-mt-28 py-20 sm:py-28', tone === 'white' ? 'bg-white' : 'bg-cream')}>
            <div className="mx-auto max-w-6xl px-6">
                <SectionHeading title={title} subtitle={subtitle} />

                <motion.ol
                    variants={container}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.25 }}
                    className="mt-16 flex flex-col items-start gap-8 lg:flex-row lg:gap-4"
                >
                    {steps.map((step, i) => (
                        <Fragment key={step.text}>
                            <StepColumn step={step} index={i} icon={icons[i % icons.length]} />
                            {i < steps.length - 1 && <FlowArrow />}
                        </Fragment>
                    ))}
                </motion.ol>
            </div>
        </section>
    );
}
