import { cn } from '@/lib/utils';

export default function SectionHeading({
    title,
    subtitle,
    align = 'center',
    tone = 'navy',
    className,
}: {
    title: string;
    subtitle?: string;
    align?: 'center' | 'left';
    tone?: 'navy' | 'cream';
    className?: string;
}) {
    return (
        <div className={cn(align === 'center' && 'mx-auto max-w-3xl text-center', className)}>
            <h2
                className={cn(
                    'text-[clamp(1.9rem,4.5vw,3rem)] font-extrabold leading-tight tracking-[-0.02em]',
                    tone === 'navy' ? 'text-navy' : 'text-cream',
                )}
            >
                {title}
            </h2>
            {subtitle && (
                <p
                    className={cn(
                        'mt-5 text-lg leading-relaxed',
                        align === 'center' && 'mx-auto max-w-2xl',
                        tone === 'navy' ? 'text-navy/65' : 'text-cream/70',
                    )}
                >
                    {subtitle}
                </p>
            )}
        </div>
    );
}
