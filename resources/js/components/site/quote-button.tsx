import { Link, usePage } from '@inertiajs/react';
import { ArrowRight } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import type { SharedProps } from '@/types/site';

/** The single primary action of the site: "Demander un devis". */
export default function QuoteButton({ size = 'lg', className }: { size?: 'sm' | 'lg'; className?: string }) {
    const { translations: t, paths } = usePage<SharedProps>().props;

    return (
        <Button
            asChild
            className={cn(
                'group h-auto rounded-full bg-orange font-semibold text-cream shadow-[0_16px_34px_-12px_rgba(244,125,8,0.6)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-orange hover:shadow-[0_20px_40px_-10px_rgba(244,125,8,0.65)]',
                size === 'lg' ? 'px-7 py-3.5 text-base' : 'px-4 py-2 text-sm',
                className,
            )}
        >
            <Link href={paths.quote}>
                {t.cta}
                <ArrowRight className="transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
        </Button>
    );
}
