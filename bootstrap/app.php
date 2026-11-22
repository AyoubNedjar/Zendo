<?php

use App\Http\Middleware\HandleInertiaRequests;
use App\Support\Site;
use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;
use Illuminate\Http\Middleware\AddLinkHeadersForPreloadedAssets;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Symfony\Component\HttpFoundation\Response;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware) {
        $middleware->web(append: [
            HandleInertiaRequests::class,
            AddLinkHeadersForPreloadedAssets::class,
        ]);
    })
    ->withExceptions(function (Exceptions $exceptions) {
        // Branded error pages. 404 always; 500/503 only outside debug mode
        // so the developer still sees the stack trace locally.
        $exceptions->respond(function (Response $response, Throwable $e, Request $request) {
            $status = $response->getStatusCode();
            $branded = $status === 404 || (in_array($status, [500, 503], true) && ! config('app.debug'));

            if (! $branded || ($request->expectsJson() && ! $request->header('X-Inertia'))) {
                return $response;
            }

            // Unknown URLs never reach the locale middleware: guess from the path.
            $locale = Site::resolveLocale($request->segment(1));
            app()->setLocale($locale);

            return Inertia::render('error', [...Site::shared($locale, null), 'status' => $status])
                ->toResponse($request)
                ->setStatusCode($status);
        });
    })->create();
