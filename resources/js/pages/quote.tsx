import { Link, useForm, usePage } from '@inertiajs/react';
import { CheckCircle2 } from 'lucide-react';
import type { FormEvent, ReactNode } from 'react';

import SiteLayout from '@/components/site/site-layout';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import type { QuoteContent, SharedProps } from '@/types/site';

const fieldClass = 'mt-2 rounded-xl border-navy/15 bg-white text-navy placeholder:text-navy/40 focus-visible:ring-orange/40 focus-visible:ring-offset-0';

function Field({ id, label, optional, error, help, children }: { id: string; label: string; optional?: string; error?: string; help?: string; children: ReactNode }) {
    return (
        <div>
            <Label htmlFor={id} className="text-navy">
                {label} {optional && <span className="font-normal text-navy/40">{optional}</span>}
            </Label>
            {children}
            {help && !error && <p className="mt-1.5 text-sm text-navy/50">{help}</p>}
            {error && <p className="mt-1.5 text-sm font-medium text-orange">{error}</p>}
        </div>
    );
}

export default function Quote({ content: q }: { content: QuoteContent }) {
    const { paths, flash } = usePage<SharedProps>().props;

    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        company: '',
        phone: '',
        channel: '',
        volume: '',
        live_volume: '',
        products: '',
        message: '',
        consent: false as boolean,
    });

    // Live day volume only matters for TikTok Shop sellers.
    const askLiveVolume = data.channel === 'tiktok' || data.channel === 'multiple';

    const submit = (e: FormEvent) => {
        e.preventDefault();
        post(paths.quote, { preserveScroll: true, onSuccess: () => reset() });
    };

    return (
        <SiteLayout meta={q.meta}>
            <div className="mx-auto grid max-w-6xl gap-10 px-6 pb-28 pt-32 lg:grid-cols-5 lg:gap-16 lg:pt-40">
                <aside className="zendo-rise lg:col-span-2 lg:pt-6" style={{ animationDelay: '60ms' }}>
                    <h1 className="text-[clamp(2.25rem,5vw,3.25rem)] font-extrabold leading-[1.02] tracking-[-0.02em] text-navy">{q.title}</h1>
                    <p className="mt-5 max-w-md text-lg leading-relaxed text-navy/70">{q.subtitle}</p>

                    <p className="mt-10 text-sm font-semibold uppercase tracking-wide text-navy/50">{q.aside_title}</p>
                    <ol className="mt-4 space-y-4">
                        {q.steps.map((step, i) => (
                            <li key={step} className="flex items-start gap-3.5">
                                <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-orange text-sm font-bold text-cream">{i + 1}</span>
                                <span className="text-base leading-relaxed text-navy/80">{step}</span>
                            </li>
                        ))}
                    </ol>
                </aside>

                <div className="zendo-rise lg:col-span-3" style={{ animationDelay: '150ms' }}>
                    <Card className="rounded-3xl border-0 bg-white text-navy shadow-[0_30px_80px_-44px_rgba(13,27,50,0.45)] ring-1 ring-navy/10">
                        <CardContent className="p-6 sm:p-8">
                            {flash?.success && (
                                <Alert className="mb-6 rounded-2xl border-orange/30 bg-orange/5 text-navy">
                                    <CheckCircle2 className="size-5 text-orange" />
                                    <AlertTitle>{q.success_title}</AlertTitle>
                                    <AlertDescription className="text-navy/70">{q.success}</AlertDescription>
                                </Alert>
                            )}

                            <form onSubmit={submit} className="space-y-5" noValidate>
                                <div className="grid gap-5 sm:grid-cols-2">
                                    <Field id="name" label={q.fields.name} error={errors.name}>
                                        <Input
                                            id="name"
                                            value={data.name}
                                            onChange={(e) => setData('name', e.target.value)}
                                            placeholder={q.placeholders.name}
                                            className={fieldClass}
                                            autoComplete="name"
                                        />
                                    </Field>

                                    <Field id="email" label={q.fields.email} error={errors.email}>
                                        <Input
                                            id="email"
                                            type="email"
                                            value={data.email}
                                            onChange={(e) => setData('email', e.target.value)}
                                            placeholder={q.placeholders.email}
                                            className={fieldClass}
                                            autoComplete="email"
                                        />
                                    </Field>

                                    <Field id="company" label={q.fields.company} optional={q.optional} error={errors.company}>
                                        <Input
                                            id="company"
                                            value={data.company}
                                            onChange={(e) => setData('company', e.target.value)}
                                            placeholder={q.placeholders.company}
                                            className={fieldClass}
                                            autoComplete="organization"
                                        />
                                    </Field>

                                    <Field id="phone" label={q.fields.phone} optional={q.optional} error={errors.phone}>
                                        <Input
                                            id="phone"
                                            type="tel"
                                            value={data.phone}
                                            onChange={(e) => setData('phone', e.target.value)}
                                            placeholder={q.placeholders.phone}
                                            className={fieldClass}
                                            autoComplete="tel"
                                        />
                                    </Field>

                                    <Field id="channel" label={q.fields.channel} error={errors.channel}>
                                        <Select value={data.channel} onValueChange={(v) => setData('channel', v)}>
                                            <SelectTrigger id="channel" className={fieldClass}>
                                                <SelectValue placeholder={q.placeholders.select} />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {Object.entries(q.channels).map(([value, label]) => (
                                                    <SelectItem key={value} value={value}>
                                                        {label}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </Field>

                                    <Field id="volume" label={q.fields.volume} error={errors.volume}>
                                        <Select value={data.volume} onValueChange={(v) => setData('volume', v)}>
                                            <SelectTrigger id="volume" className={fieldClass}>
                                                <SelectValue placeholder={q.placeholders.select} />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {Object.entries(q.volumes).map(([value, label]) => (
                                                    <SelectItem key={value} value={value}>
                                                        {label}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </Field>

                                    {askLiveVolume && (
                                        <Field id="live_volume" label={q.fields.live_volume} optional={q.optional} error={errors.live_volume}>
                                            <Input
                                                id="live_volume"
                                                inputMode="numeric"
                                                value={data.live_volume}
                                                onChange={(e) => setData('live_volume', e.target.value)}
                                                placeholder={q.placeholders.live_volume}
                                                className={fieldClass}
                                            />
                                        </Field>
                                    )}
                                </div>

                                <Field id="products" label={q.fields.products} error={errors.products} help={q.help.products}>
                                    <Input
                                        id="products"
                                        value={data.products}
                                        onChange={(e) => setData('products', e.target.value)}
                                        placeholder={q.placeholders.products}
                                        className={fieldClass}
                                    />
                                </Field>

                                <Field id="message" label={q.fields.message} optional={q.optional} error={errors.message}>
                                    <Textarea
                                        id="message"
                                        value={data.message}
                                        onChange={(e) => setData('message', e.target.value)}
                                        placeholder={q.placeholders.message}
                                        rows={5}
                                        className={fieldClass}
                                    />
                                </Field>

                                <div>
                                    <div className="flex items-start gap-3 pt-1">
                                        <Checkbox
                                            id="consent"
                                            checked={data.consent}
                                            onCheckedChange={(c) => setData('consent', c === true)}
                                            className="mt-0.5 border-navy/30 data-[state=checked]:border-orange data-[state=checked]:bg-orange data-[state=checked]:text-cream"
                                        />
                                        <div className="text-sm leading-relaxed text-navy/70">
                                            <Label htmlFor="consent" className="font-normal leading-relaxed text-navy/70">
                                                {q.consent}
                                            </Label>{' '}
                                            <Link href={paths.privacy} className="font-medium text-navy underline underline-offset-4 hover:text-orange">
                                                {q.consent_link}
                                            </Link>
                                        </div>
                                    </div>
                                    {errors.consent && <p className="mt-1.5 text-sm font-medium text-orange">{errors.consent}</p>}
                                </div>

                                <Button
                                    type="submit"
                                    disabled={processing}
                                    className="h-12 w-full rounded-full bg-orange text-base font-semibold text-cream shadow-[0_16px_34px_-12px_rgba(244,125,8,0.6)] transition-all duration-200 hover:bg-orange/90 disabled:opacity-60"
                                >
                                    {processing ? q.submitting : q.submit}
                                </Button>
                            </form>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </SiteLayout>
    );
}
