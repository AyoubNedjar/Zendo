<?php

namespace App\Http\Controllers;

use App\Support\Site;
use Illuminate\Http\Response;

class SitemapController extends Controller
{
    /**
     * Every public page in every locale, with its hreflang alternates.
     */
    public function sitemap(): Response
    {
        $xml = '<?xml version="1.0" encoding="UTF-8"?>'."\n";
        $xml .= '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">'."\n";

        foreach (array_keys(config('site.pages')) as $page) {
            $alternates = Site::alternates(Site::defaultLocale().".{$page}", true);

            foreach ($alternates as $url) {
                $xml .= "  <url>\n    <loc>".e($url)."</loc>\n";
                foreach ($alternates as $hreflang => $href) {
                    $xml .= '    <xhtml:link rel="alternate" hreflang="'.$hreflang.'" href="'.e($href).'"/>'."\n";
                }
                $xml .= '    <xhtml:link rel="alternate" hreflang="x-default" href="'.e($alternates[Site::defaultLocale()]).'"/>'."\n";
                $xml .= "  </url>\n";
            }
        }

        $xml .= '</urlset>'."\n";

        return response($xml, 200, ['Content-Type' => 'application/xml; charset=UTF-8']);
    }

    public function robots(): Response
    {
        $body = "User-agent: *\nDisallow:\n\nSitemap: ".route('sitemap')."\n";

        return response($body, 200, ['Content-Type' => 'text/plain; charset=UTF-8']);
    }
}
