<?php

return [

    /*
    |--------------------------------------------------------------------------
    | Locales
    |--------------------------------------------------------------------------
    |
    | The first locale is the default one: "/" redirects to it, it is the
    | x-default hreflang, and any missing translation falls back to it.
    |
    */

    'locales' => ['fr', 'nl'],

    /*
    |--------------------------------------------------------------------------
    | Public pages and their slug per locale
    |--------------------------------------------------------------------------
    |
    | Each page gets one named route per locale: "{locale}.{page}".
    |
    */

    'pages' => [
        'home' => ['fr' => '', 'nl' => ''],
        'tiktok' => ['fr' => 'fulfilment-tiktok-shop', 'nl' => 'fulfilment-tiktok-shop'],
        'ecommerce' => ['fr' => 'fulfilment-ecommerce', 'nl' => 'fulfilment-ecommerce'],
        'quote' => ['fr' => 'devis', 'nl' => 'offerte'],
        'legal' => ['fr' => 'mentions-legales', 'nl' => 'wettelijke-vermeldingen'],
        'privacy' => ['fr' => 'confidentialite', 'nl' => 'privacy'],
        'terms' => ['fr' => 'conditions', 'nl' => 'voorwaarden'],
    ],

    /*
    |--------------------------------------------------------------------------
    | Business details (JSON-LD LocalBusiness)
    |--------------------------------------------------------------------------
    |
    | Placeholders stay in brackets until the depot is signed.
    |
    */

    'business' => [
        'name' => 'Zendo',
        'street' => '[ADRESSE]',
        'country' => 'BE',
        'phone' => '[TÉLÉPHONE]',
        'hours' => '[HORAIRES]',
    ],

];
