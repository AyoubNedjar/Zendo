<?php

// Texts shared by every page: navigation, footer, common blocks, errors.

return [
    'nav' => [
        'home_label' => 'Zendo, terug naar de homepage',
        'solutions' => 'Oplossingen',
        'tiktok' => 'TikTok Shop',
        'tiktok_desc' => 'Uw verkoop via live, verzonden vanuit België.',
        'ecommerce' => 'E-commerce',
        'ecommerce_desc' => 'Eén voorraad voor al uw kanalen.',
        'method' => 'Werkwijze',
        'pricing' => 'Tarieven',
        'faq' => 'FAQ',
        'menu' => 'Menu',
        'close' => 'Sluiten',
        'lang_label' => 'Kies de taal',
    ],

    'cta' => 'Offerte aanvragen',
    'prices_link' => 'Bekijk alle tarieven',

    'delivery_options' => [
        'pickup' => 'Afhaalpunt',
        'home' => 'Thuislevering',
    ],

    // Shared FAQ answer, referenced as ['shared' => 'vat'] in page FAQs.
    'vat' => [
        'q' => 'Wat moet ik weten over btw?',
        'a' => 'Voorraad opslaan in België kan, afhankelijk van uw situatie, een Belgische btw-registratie vereisen. Wij zijn geen boekhouders: laat uw situatie nakijken voordat u ons voorraad stuurt.',
    ],

    'footer' => [
        'tagline' => 'Opslag en verzending van pakketten vanuit België.',
        'company' => '[WETTELIJKE NAAM], KBO [NUMMER]',
        'contact_title' => 'Contact',
        'address' => '[ADRES VAN HET DEPOT]',
        'email' => '[E-MAIL]',
        'phone' => '[TELEFOON]',
        'service_title' => 'De dienst',
        'legal_title' => 'Juridisch',
        'legal' => 'Wettelijke vermeldingen',
        'privacy' => 'Privacy',
        'terms' => 'Voorwaarden',
        'owner' => '[WETTELIJKE NAAM]',
        'not_affiliated' => 'Zendo is niet verbonden aan TikTok.',
    ],

    'errors' => [
        'home' => 'Terug naar de homepage',
        '404' => [
            'title' => 'Deze pagina ligt niet in onze rekken.',
            'text' => 'Het adres is misschien veranderd, of bevat een tikfout. De rest van de site is wel netjes opgeruimd.',
        ],
        '500' => [
            'title' => 'Een probleem aan onze kant.',
            'text' => 'Probeer het over enkele minuten opnieuw. Blijft het probleem bestaan, mail ons dan op [E-MAIL].',
        ],
        '503' => [
            'title' => 'Een probleem aan onze kant.',
            'text' => 'Probeer het over enkele minuten opnieuw. Blijft het probleem bestaan, mail ons dan op [E-MAIL].',
        ],
    ],
];
