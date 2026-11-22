<?php

namespace App\Support;

/**
 * Locale, translation and URL helpers for the public site.
 */
class Site
{
    /**
     * @return array<int, string>
     */
    public static function locales(): array
    {
        return config('site.locales');
    }

    public static function defaultLocale(): string
    {
        return self::locales()[0];
    }

    public static function resolveLocale(?string $candidate): string
    {
        return in_array($candidate, self::locales(), true) ? $candidate : self::defaultLocale();
    }

    /**
     * A translation group, falling back to the default locale section by
     * section. Dutch is translated only once the French texts are validated,
     * so any section missing in "nl" is served in French meanwhile.
     *
     * @return array<string, mixed>
     */
    public static function translations(string $group, ?string $locale = null): array
    {
        $locale ??= app()->getLocale();

        $base = trans($group, [], self::defaultLocale());
        $base = is_array($base) ? $base : [];

        if ($locale !== self::defaultLocale()) {
            $local = trans($group, [], $locale);
            $base = is_array($local) ? array_replace($base, $local) : $base;
        }

        return self::typography($base);
    }

    /**
     * French typography: the space before ? ! : ; never breaks, so a
     * question mark is never left alone at the start of a line.
     *
     * @param  array<string, mixed>  $lines
     * @return array<string, mixed>
     */
    protected static function typography(array $lines): array
    {
        array_walk_recursive($lines, function (&$value) {
            if (is_string($value)) {
                $value = preg_replace('/ ([?!:;»])/u', "\u{00A0}$1", $value);
                $value = str_replace('« ', "«\u{00A0}", $value);
            }
        });

        return $lines;
    }

    /**
     * Relative path of every public page in a locale, keyed by page name.
     *
     * @return array<string, string>
     */
    public static function paths(?string $locale = null): array
    {
        $locale ??= app()->getLocale();

        $paths = [];
        foreach (array_keys(config('site.pages')) as $page) {
            $paths[$page] = route("{$locale}.{$page}", [], false);
        }

        return $paths;
    }

    /**
     * Page name from a route name such as "fr.tiktok", or null.
     */
    public static function pageFromRoute(?string $routeName): ?string
    {
        if (! $routeName || ! str_contains($routeName, '.')) {
            return null;
        }

        [$locale, $page] = explode('.', $routeName, 2);

        return in_array($locale, self::locales(), true) && array_key_exists($page, config('site.pages'))
            ? $page
            : null;
    }

    /**
     * The same page in every locale (language switcher and hreflang).
     * Unknown pages map to the home page of each locale.
     *
     * @return array<string, string>
     */
    public static function alternates(?string $routeName, bool $absolute = false): array
    {
        $page = self::pageFromRoute($routeName) ?? 'home';

        $alternates = [];
        foreach (self::locales() as $locale) {
            $alternates[$locale] = route("{$locale}.{$page}", [], $absolute);
        }

        return $alternates;
    }

    /**
     * Canonical URL and hreflang alternates for the root view.
     *
     * @return array{canonical: string, alternates: array<string, string>}
     */
    public static function seo(string $locale, ?string $routeName): array
    {
        $alternates = self::alternates($routeName, true);

        return [
            'canonical' => $alternates[$locale],
            'alternates' => $alternates + ['x-default' => $alternates[self::defaultLocale()]],
        ];
    }

    /**
     * Props every public page needs, also used where the Inertia middleware
     * did not run (error pages for unknown URLs).
     *
     * @return array<string, mixed>
     */
    public static function shared(string $locale, ?string $routeName): array
    {
        return [
            'locale' => $locale,
            'locales' => self::locales(),
            'translations' => self::translations('site', $locale),
            'paths' => self::paths($locale),
            'alternates' => self::alternates($routeName),
        ];
    }
}
