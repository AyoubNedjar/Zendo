export interface Meta {
    title: string;
    description: string;
}

export interface FaqItem {
    q: string;
    a: string;
}

export interface Faq {
    title: string;
    items: FaqItem[];
}

export interface TitledText {
    title: string;
    text: string;
    note?: string | null;
}

/** Texts shared by every page (lang/{locale}/site.php). */
export interface SiteTranslations {
    nav: {
        home_label: string;
        solutions: string;
        tiktok: string;
        tiktok_desc: string;
        ecommerce: string;
        ecommerce_desc: string;
        method: string;
        pricing: string;
        faq: string;
        menu: string;
        close: string;
        lang_label: string;
    };
    cta: string;
    prices_link: string;
    delivery_options: { pickup: string; home: string };
    vat: FaqItem;
    footer: {
        tagline: string;
        company: string;
        contact_title: string;
        address: string;
        email: string;
        phone: string;
        service_title: string;
        legal_title: string;
        legal: string;
        privacy: string;
        terms: string;
        owner: string;
        not_affiliated: string;
    };
    errors: { home: string } & Record<'404' | '500' | '503', { title: string; text: string }>;
}

export type PageName = 'home' | 'tiktok' | 'ecommerce' | 'quote' | 'legal' | 'privacy' | 'terms';

export interface SharedProps {
    locale: string;
    locales: string[];
    translations: SiteTranslations;
    paths: Record<PageName, string>;
    alternates: Record<string, string>;
    flash?: { success?: boolean | null };
    [key: string]: unknown;
}

export interface PricingPlan {
    name: string;
    range: string;
    prep: string;
    extra: string;
    storage: string;
    return: string;
    featured?: boolean;
}

export interface PricingContent {
    title: string;
    subtitle: string;
    badge: string;
    features: { prep: string; extra: string; storage: string; return: string };
    plans: PricingPlan[];
    footnote: string;
}

export interface HomeContent {
    meta: Meta;
    hero: {
        title_line_1: string;
        title_line_2: string;
        subtitle: string;
        subtitle_accent: string;
        pills: string[];
        cta_secondary: string;
    };
    problem: { title: string; text: string };
    method: { title: string; subtitle: string; steps: { title: string; text: string }[] };
    included: {
        title: string;
        subtitle: string;
        left_title: string;
        left_items: string[];
        right_title: string;
        right_items: string[];
    };
    delivery: TitledText;
    pricing: PricingContent;
    audience: {
        title: string;
        subtitle: string;
        tiktok: { title: string; text: string; link: string };
        ecommerce: { title: string; text: string; link: string };
    };
    team: {
        title: string;
        text: string;
        closing: string;
        facts: string[];
        photos: { placeholder: string; alt: string }[];
    };
    faq: Faq;
    final: { title: string; text: string };
}

export interface LandingHero {
    eyebrow: string;
    title: string;
    intro: string;
    pills: string[];
}

export interface TiktokContent {
    meta: Meta;
    hero: LandingHero;
    points: TitledText[];
    steps: { title: string; items: { text: string }[] };
    delivery: TitledText;
    prices: { title: string; text: string };
    faq: Faq;
    final: { title: string; text: string };
}

export interface EcommerceContent {
    meta: Meta;
    hero: LandingHero;
    connect: TitledText;
    stock: TitledText & { channels: string[]; label: string };
    returns: TitledText & { flow: string[] };
    delivery: TitledText;
    b2b: TitledText;
    prices: { title: string; text: string };
    faq: Faq;
    final: { title: string; text: string };
}

export interface QuoteContent {
    meta: Meta;
    title: string;
    subtitle: string;
    aside_title: string;
    steps: string[];
    fields: Record<'name' | 'email' | 'company' | 'phone' | 'channel' | 'volume' | 'live_volume' | 'products' | 'message', string>;
    placeholders: Record<'name' | 'email' | 'company' | 'phone' | 'live_volume' | 'products' | 'message' | 'select', string>;
    help: { products: string };
    channels: Record<'tiktok' | 'shopify' | 'woocommerce' | 'bol' | 'amazon' | 'multiple' | 'other', string>;
    volumes: Record<'lt_300' | 'from_300_1500' | 'gt_1500' | 'unknown', string>;
    optional: string;
    consent: string;
    consent_link: string;
    submit: string;
    submitting: string;
    success_title: string;
    success: string;
}

export interface LegalDocument {
    meta: Meta;
    title: string;
    sections: { title: string; body: string[] }[];
}
