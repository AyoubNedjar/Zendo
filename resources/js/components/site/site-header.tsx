import { Link, usePage } from '@inertiajs/react';
import { Menu } from 'lucide-react';

import LanguageSwitcher from '@/components/site/language-switcher';
import QuoteButton from '@/components/site/quote-button';
import { Button } from '@/components/ui/button';
import {
    NavigationMenu,
    NavigationMenuContent,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    NavigationMenuTrigger,
    navigationMenuTriggerStyle,
} from '@/components/ui/navigation-menu';
import { Separator } from '@/components/ui/separator';
import { Sheet, SheetClose, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import type { SharedProps } from '@/types/site';

const navItemClass = 'h-9 rounded-full bg-transparent px-3.5 text-sm font-medium text-navy/70 hover:bg-cream hover:text-navy focus:bg-cream data-[state=open]:bg-cream';

export default function SiteHeader() {
    const { translations: t, paths } = usePage<SharedProps>().props;

    const solutions = [
        { label: t.nav.tiktok, description: t.nav.tiktok_desc, href: paths.tiktok },
        { label: t.nav.ecommerce, description: t.nav.ecommerce_desc, href: paths.ecommerce },
    ];

    // Méthode, Tarifs and FAQ are anchors of the home page.
    const anchors = [
        { label: t.nav.method, href: `${paths.home}#methode` },
        { label: t.nav.pricing, href: `${paths.home}#tarifs` },
        { label: t.nav.faq, href: `${paths.home}#faq` },
    ];

    // right-scroll-bar-position: when a Select or the Sheet locks scrolling, the
    // scrollbar disappears; this class lets Radix shift the fixed header by the
    // same width as the page, so it does not jump sideways.
    return (
        <header className="right-scroll-bar-position fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:pt-6">
            <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-full bg-white/85 py-2 pl-4 pr-2 shadow-[0_14px_44px_-16px_rgba(13,27,50,0.3)] ring-1 ring-navy/5 backdrop-blur-md sm:pl-5">
                <Link href={paths.home} aria-label={t.nav.home_label} className="flex shrink-0 items-center">
                    <img src="/images/zendo-logo.png" alt="Zendo" className="h-8 w-auto" width={1399} height={383} />
                </Link>

                {/* Desktop navigation */}
                <NavigationMenu className="hidden lg:flex">
                    <NavigationMenuList className="gap-1 space-x-0">
                        <NavigationMenuItem>
                            <NavigationMenuTrigger className={navItemClass}>{t.nav.solutions}</NavigationMenuTrigger>
                            <NavigationMenuContent>
                                <ul className="grid w-[360px] gap-1 p-2">
                                    {solutions.map((item) => (
                                        <li key={item.href}>
                                            <NavigationMenuLink asChild>
                                                <Link href={item.href} className="block rounded-xl p-3 transition-colors hover:bg-cream focus:bg-cream">
                                                    <span className="block text-sm font-semibold text-navy">{item.label}</span>
                                                    <span className="mt-1 block text-sm leading-snug text-navy/60">{item.description}</span>
                                                </Link>
                                            </NavigationMenuLink>
                                        </li>
                                    ))}
                                </ul>
                            </NavigationMenuContent>
                        </NavigationMenuItem>

                        {anchors.map((item) => (
                            <NavigationMenuItem key={item.href}>
                                <NavigationMenuLink asChild className={cn(navigationMenuTriggerStyle(), navItemClass)}>
                                    <a href={item.href}>{item.label}</a>
                                </NavigationMenuLink>
                            </NavigationMenuItem>
                        ))}
                    </NavigationMenuList>
                </NavigationMenu>

                <div className="flex items-center gap-2">
                    <QuoteButton size="sm" className="hidden hover:translate-y-0 sm:inline-flex" />
                    <LanguageSwitcher className="hidden lg:flex" />

                    {/* Mobile navigation */}
                    <Sheet>
                        <SheetTrigger asChild>
                            <Button variant="ghost" size="icon" className="rounded-full text-navy hover:bg-cream lg:hidden">
                                <Menu className="size-5" />
                                <span className="sr-only">{t.nav.menu}</span>
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="right" className="flex w-[85%] flex-col gap-6 border-navy/10 bg-cream text-navy">
                            <SheetHeader className="text-left">
                                <SheetTitle className="text-navy">{t.nav.menu}</SheetTitle>
                            </SheetHeader>

                            <nav className="flex flex-col gap-1">
                                <p className="px-1 text-xs font-semibold uppercase tracking-wide text-navy/45">{t.nav.solutions}</p>
                                {solutions.map((item) => (
                                    <SheetClose asChild key={item.href}>
                                        <Link href={item.href} className="rounded-xl px-1 py-2.5 text-lg font-semibold text-navy">
                                            {item.label}
                                        </Link>
                                    </SheetClose>
                                ))}
                                <Separator className="my-3 bg-navy/10" />
                                {anchors.map((item) => (
                                    <SheetClose asChild key={item.href}>
                                        <a href={item.href} className="rounded-xl px-1 py-2.5 text-lg font-semibold text-navy">
                                            {item.label}
                                        </a>
                                    </SheetClose>
                                ))}
                            </nav>

                            <div className="mt-auto flex flex-col items-start gap-4">
                                <QuoteButton className="w-full" />
                                <LanguageSwitcher />
                            </div>
                        </SheetContent>
                    </Sheet>
                </div>
            </div>
        </header>
    );
}
