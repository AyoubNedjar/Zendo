import { usePage } from '@inertiajs/react';
import { House, MapPin, Tag } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';

import SectionHeading from '@/components/site/section-heading';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import type { SharedProps, TitledText } from '@/types/site';

/**
 * "Point relais ou domicile": the two options take turns being the one
 * picked, to show that the label follows the customer's choice.
 */
export default function DeliveryOptions({ content, tone = 'white' }: { content: TitledText; tone?: 'white' | 'cream' }) {
    const { translations: t } = usePage<SharedProps>().props;
    const reduceMotion = useReducedMotion();
    const [picked, setPicked] = useState(0);

    useEffect(() => {
        if (reduceMotion) return;
        const timer = window.setInterval(() => setPicked((p) => (p + 1) % 2), 2600);
        return () => window.clearInterval(timer);
    }, [reduceMotion]);

    const options = [
        { label: t.delivery_options.pickup, icon: MapPin },
        { label: t.delivery_options.home, icon: House },
    ];

    return (
        <section className={cn('py-20 sm:py-28', tone === 'white' ? 'bg-white' : 'bg-cream')}>
            <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-20">
                <div>
                    <SectionHeading title={content.title} subtitle={content.text} align="left" />
                    {content.note && <p className="mt-5 text-sm text-navy/50">{content.note}</p>}
                </div>

                <div className="grid grid-cols-2 gap-4 sm:gap-6">
                    {options.map(({ label, icon: Icon }, i) => {
                        const active = picked === i;
                        return (
                            <Card
                                key={label}
                                className={cn(
                                    'relative rounded-3xl border-0 bg-white transition-all duration-500',
                                    tone === 'white' && 'bg-cream',
                                    active ? 'shadow-[0_30px_70px_-36px_rgba(244,125,8,0.6)] ring-2 ring-orange' : 'ring-1 ring-navy/10',
                                )}
                            >
                                <CardContent className="flex flex-col items-center gap-4 p-6 pt-8 text-center sm:p-8 sm:pt-10">
                                    <Icon className={cn('size-10 transition-colors duration-500', active ? 'text-orange' : 'text-navy/40')} strokeWidth={1.75} />
                                    <span className="text-base font-bold text-navy sm:text-lg">{label}</span>
                                    <motion.span
                                        animate={{ opacity: active ? 1 : 0, y: active ? 0 : 6 }}
                                        transition={{ duration: 0.35 }}
                                        className="flex size-9 items-center justify-center rounded-full bg-navy text-cream"
                                        aria-hidden="true"
                                    >
                                        <Tag className="size-4" />
                                    </motion.span>
                                </CardContent>
                            </Card>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
