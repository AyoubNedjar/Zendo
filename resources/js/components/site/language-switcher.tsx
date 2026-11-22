import { Link, usePage } from '@inertiajs/react';

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import type { SharedProps } from '@/types/site';

/** FR / NL switcher: links to the same page in the other language. */
export default function LanguageSwitcher({ className }: { className?: string }) {
    const { locale, locales, alternates, translations: t } = usePage<SharedProps>().props;

    return (
        <nav aria-label={t.nav.lang_label} className={cn('flex items-center gap-1 rounded-full bg-cream p-1 ring-1 ring-navy/5', className)}>
            {locales.map((code) => {
                const active = code === locale;
                return (
                    <Button
                        key={code}
                        asChild
                        variant="ghost"
                        size="sm"
                        className={cn(
                            'h-auto rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide',
                            active ? 'bg-navy text-cream hover:bg-navy hover:text-cream' : 'text-navy/50 hover:bg-transparent hover:text-navy',
                        )}
                    >
                        <Link href={alternates[code]} hrefLang={code} aria-current={active ? 'page' : undefined}>
                            {code}
                        </Link>
                    </Button>
                );
            })}
        </nav>
    );
}
