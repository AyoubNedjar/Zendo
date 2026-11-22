<?php

namespace App\Http\Controllers;

use App\Support\Site;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class QuoteController extends Controller
{
    public const CHANNELS = ['tiktok', 'shopify', 'woocommerce', 'bol', 'amazon', 'multiple', 'other'];

    public const VOLUMES = ['lt_300', 'from_300_1500', 'gt_1500', 'unknown'];

    /**
     * Show the quote request form.
     */
    public function show(): Response
    {
        return Inertia::render('quote', ['content' => Site::translations('quote')]);
    }

    /**
     * Handle a quote request submission.
     */
    public function store(Request $request): RedirectResponse
    {
        $quote = Site::translations('quote');

        $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'email' => ['required', 'email', 'max:180'],
            'company' => ['nullable', 'string', 'max:160'],
            'phone' => ['nullable', 'string', 'max:40'],
            'channel' => ['required', 'in:'.implode(',', self::CHANNELS)],
            'volume' => ['required', 'in:'.implode(',', self::VOLUMES)],
            'live_volume' => ['nullable', 'string', 'max:60'],
            'products' => ['required', 'string', 'max:200'],
            'message' => ['nullable', 'string', 'max:2000'],
            'consent' => ['accepted'],
        ], [
            'required' => $quote['validation']['required'],
            'email' => $quote['validation']['email'],
            'in' => $quote['validation']['select'],
            'accepted' => $quote['validation']['consent'],
        ]);

        // No persistence yet: no database and no mailer are configured.
        // Once wired, store the lead and send the confirmation e-mail here.

        return back()->with('success', true);
    }
}
