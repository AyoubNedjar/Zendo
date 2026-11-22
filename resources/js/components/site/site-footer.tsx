import { Link, usePage } from '@inertiajs/react';

import LanguageSwitcher from '@/components/site/language-switcher';
import { Separator } from '@/components/ui/separator';
import type { SharedProps } from '@/types/site';

const linkClass = 'text-navy/70 transition-colors hover:text-navy';

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
    return (
        <div>
            <p className="text-sm font-semibold text-navy">{title}</p>
            <ul className="mt-4 space-y-2.5 text-sm">{children}</ul>
        </div>
    );
}

export default function SiteFooter() {
    const { translations: t, paths } = usePage<SharedProps>().props;
    const f = t.footer;

    return (
        <footer className="bg-white">
            <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 sm:grid-cols-2 lg:grid-cols-4">
                <div>
                    <Link href={paths.home} aria-label={t.nav.home_label} className="inline-flex">
                        <img src="/images/zendo-logo.png" alt="Zendo" className="h-8 w-auto" width={1399} height={383} />
                    </Link>
                    <p className="mt-4 max-w-xs text-sm leading-relaxed text-navy/70">{f.tagline}</p>
                    <p className="mt-3 text-sm text-navy/55">{f.company}</p>
                </div>

                <FooterColumn title={f.contact_title}>
                    <li className="text-navy/70">{f.address}</li>
                    <li className="text-navy/70">{f.email}</li>
                    <li className="text-navy/70">{f.phone}</li>
                </FooterColumn>

                <FooterColumn title={f.service_title}>
                    <li>
                        <Link href={paths.tiktok} className={linkClass}>
                            {t.nav.tiktok}
                        </Link>
                    </li>
                    <li>
                        <Link href={paths.ecommerce} className={linkClass}>
                            {t.nav.ecommerce}
                        </Link>
                    </li>
                    <li>
                        <a href={`${paths.home}#tarifs`} className={linkClass}>
                            {t.nav.pricing}
                        </a>
                    </li>
                    <li>
                        <Link href={paths.quote} className="font-semibold text-orange transition-colors hover:text-navy">
                            {t.cta}
                        </Link>
                    </li>
                </FooterColumn>

                <FooterColumn title={f.legal_title}>
                    <li>
                        <Link href={paths.legal} className={linkClass}>
                            {f.legal}
                        </Link>
                    </li>
                    <li>
                        <Link href={paths.privacy} className={linkClass}>
                            {f.privacy}
                        </Link>
                    </li>
                    <li>
                        <Link href={paths.terms} className={linkClass}>
                            {f.terms}
                        </Link>
                    </li>
                </FooterColumn>
            </div>

            <Separator className="bg-navy/10" />

            <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-6 text-sm text-navy/55 sm:flex-row sm:items-center sm:justify-between">
                <p>
                    © {new Date().getFullYear()} {f.owner}. {f.not_affiliated}
                </p>
                <LanguageSwitcher />
            </div>
        </footer>
    );
}
