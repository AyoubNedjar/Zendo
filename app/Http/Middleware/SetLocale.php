<?php

namespace App\Http\Middleware;

use App\Support\Site;
use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\View;
use Symfony\Component\HttpFoundation\Response;

class SetLocale
{
    /**
     * Resolve the locale from the first URL segment, set it on the
     * application, and expose canonical + hreflang URLs to the root view.
     */
    public function handle(Request $request, Closure $next): Response
    {
        $locale = Site::resolveLocale($request->segment(1));

        app()->setLocale($locale);

        View::share('seo', Site::seo($locale, $request->route()?->getName()));

        return $next($request);
    }
}
