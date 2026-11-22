<?php

namespace App\Http\Controllers;

use App\Support\Site;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class PageController extends Controller
{
    public function home(): Response
    {
        $content = $this->withSharedFaq(Site::translations('home'));

        return Inertia::render('home', ['content' => $content])
            ->withViewData(['jsonLd' => $this->localBusiness($content['meta']['description'])]);
    }

    public function tiktok(): Response
    {
        return Inertia::render('tiktok-shop', ['content' => $this->withSharedFaq(Site::translations('tiktok'))]);
    }

    public function ecommerce(): Response
    {
        return Inertia::render('ecommerce', ['content' => $this->withSharedFaq(Site::translations('ecommerce'))]);
    }

    public function legal(Request $request): Response
    {
        $legal = Site::translations('legal');
        $document = (string) $request->route('document');

        return Inertia::render('legal', [
            'content' => $legal[$document],
            'updated' => $legal['updated'],
        ]);
    }

    /**
     * Replace FAQ entries marked ['shared' => key] with the common answer,
     * so the VAT answer is written once and reused on every page.
     *
     * @param  array<string, mixed>  $content
     * @return array<string, mixed>
     */
    protected function withSharedFaq(array $content): array
    {
        $shared = Site::translations('site');

        $content['faq']['items'] = array_map(
            fn (array $item) => isset($item['shared']) ? $shared[$item['shared']] : $item,
            $content['faq']['items'],
        );

        return $content;
    }

    /**
     * @return array<string, mixed>
     */
    protected function localBusiness(string $description): array
    {
        $business = config('site.business');

        return [
            '@context' => 'https://schema.org',
            '@type' => 'LocalBusiness',
            'name' => $business['name'],
            'description' => $description,
            'url' => route(app()->getLocale().'.home'),
            'logo' => asset('images/zendo-logo.png'),
            'address' => [
                '@type' => 'PostalAddress',
                'streetAddress' => $business['street'],
                'addressCountry' => $business['country'],
            ],
            'telephone' => $business['phone'],
            'openingHours' => $business['hours'],
        ];
    }
}
