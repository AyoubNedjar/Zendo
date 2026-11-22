<?php

use App\Http\Controllers\PageController;
use App\Http\Controllers\QuoteController;
use App\Http\Controllers\SitemapController;
use App\Http\Middleware\SetLocale;
use App\Support\Site;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

// Visiting the bare root sends everyone to the French site.
// No IP based guessing: the language is chosen explicitly afterwards.
Route::get('/', fn () => redirect(route(Site::defaultLocale().'.home')))->name('home');

Route::get('sitemap.xml', [SitemapController::class, 'sitemap'])->name('sitemap');
Route::get('robots.txt', [SitemapController::class, 'robots'])->name('robots');

// One named route per page and per locale ("fr.quote", "nl.quote"...),
// because slugs differ between languages (/fr/devis, /nl/offerte).
foreach (Site::locales() as $locale) {
    $slug = fn (string $page) => config("site.pages.{$page}.{$locale}");

    Route::prefix($locale)
        ->name("{$locale}.")
        ->middleware(SetLocale::class)
        ->group(function () use ($slug) {
            Route::get($slug('home'), [PageController::class, 'home'])->name('home');
            Route::get($slug('tiktok'), [PageController::class, 'tiktok'])->name('tiktok');
            Route::get($slug('ecommerce'), [PageController::class, 'ecommerce'])->name('ecommerce');

            Route::get($slug('quote'), [QuoteController::class, 'show'])->name('quote');
            Route::post($slug('quote'), [QuoteController::class, 'store'])->name('quote.store');

            Route::get($slug('legal'), [PageController::class, 'legal'])->name('legal')->defaults('document', 'legal');
            Route::get($slug('privacy'), [PageController::class, 'legal'])->name('privacy')->defaults('document', 'privacy');
            Route::get($slug('terms'), [PageController::class, 'legal'])->name('terms')->defaults('document', 'terms');
        });
}

// Client area, kept for later (not linked from the public site).
Route::middleware(['auth'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');
});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
