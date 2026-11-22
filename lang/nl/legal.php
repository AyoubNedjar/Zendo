<?php

// Skeletons only. To be reviewed by a lawyer before going live.

return [
    'updated' => 'Laatst bijgewerkt: [DATUM]',

    'legal' => [
        'meta' => [
            'title' => 'Wettelijke vermeldingen | Zendo',
            'description' => 'Wettelijke informatie over Zendo: [WETTELIJKE NAAM], KBO [NUMMER], adres en contact.',
        ],
        'title' => 'Wettelijke vermeldingen',
        'sections' => [
            [
                'title' => 'Uitgever van de site',
                'body' => ['[WETTELIJKE NAAM], [RECHTSVORM], met maatschappelijke zetel in [ADRES].', 'KBO [NUMMER], btw [NUMMER].'],
            ],
            [
                'title' => 'Contact',
                'body' => ['E-mail: [E-MAIL]', 'Telefoon: [TELEFOON]'],
            ],
            [
                'title' => 'Verantwoordelijke uitgever',
                'body' => ['[VOORNAAM NAAM]'],
            ],
            [
                'title' => 'Hosting',
                'body' => ['[NAAM VAN DE HOSTINGPROVIDER], [ADRES VAN DE HOSTINGPROVIDER]'],
            ],
            [
                'title' => 'Eigendom',
                'body' => ['De teksten, het logo en de afbeeldingen van deze site behoren toe aan [WETTELIJKE NAAM]. Elke overname vereist onze schriftelijke toestemming.'],
            ],
            [
                'title' => 'Vermelde merken',
                'body' => ['Zendo is niet verbonden aan TikTok. De namen van de vermelde platformen behoren toe aan hun respectieve eigenaars.'],
            ],
        ],
    ],

    'privacy' => [
        'meta' => [
            'title' => 'Privacybeleid | Zendo',
            'description' => 'Welke gegevens Zendo verzamelt via het offerteformulier, waarom, hoe lang, en hoe u uw rechten uitoefent.',
        ],
        'title' => 'Privacybeleid',
        'sections' => [
            [
                'title' => 'Wie uw gegevens verwerkt',
                'body' => ['[WETTELIJKE NAAM], [ADRES], KBO [NUMMER]. Contact: [E-MAIL].'],
            ],
            [
                'title' => 'Wat we verzamelen',
                'body' => ['De gegevens die u invult in het offerteformulier: naam, e-mail, bedrijf, telefoon, verkoopkanaal, aantal bestellingen, soort producten en bericht. Niets anders.'],
            ],
            [
                'title' => 'Waarom',
                'body' => ['Om u te antwoorden en u een prijs te sturen. We gebruiken ze niet voor iets anders en we verkopen ze niet.'],
            ],
            [
                'title' => 'Hoe lang',
                'body' => ['[DUUR], daarna verwijderd als er geen contract wordt ondertekend.'],
            ],
            [
                'title' => 'Met wie',
                'body' => ['Met niemand. [Behalve hostingprovider en e-mailtool, op te lijsten]'],
            ],
            [
                'title' => 'Cookies',
                'body' => ['[Geen cookies voor bezoekersmetingen / lijst als er een tool wordt toegevoegd]'],
            ],
            [
                'title' => 'Uw rechten',
                'body' => ['U kunt inzage, verbetering of verwijdering van uw gegevens vragen, of u verzetten tegen de verwerking ervan. Schrijf naar [E-MAIL].', 'U kunt ook een klacht indienen bij de Gegevensbeschermingsautoriteit.'],
            ],
        ],
    ],

    'terms' => [
        'meta' => [
            'title' => 'Algemene voorwaarden | Zendo',
            'description' => 'Voorwaarden voor opslag en verzending bij Zendo: aansprakelijkheid, verzekering, termijnen, retouren en opslagduur.',
        ],
        'title' => 'Algemene voorwaarden',
        'sections' => [
            [
                'title' => 'Voorwerp',
                'body' => ['Opslag van uw goederen, verwerking van uw bestellingen en overdracht van de pakketten aan de vervoerder.'],
            ],
            [
                'title' => 'Ontvangst van de voorraad',
                'body' => ['Elke levering wordt bij ontvangst geteld. Verschillen met uw leveringsbon worden u gemeld binnen [TERMIJN].'],
            ],
            [
                'title' => 'Geweigerde producten',
                'body' => ['Gevaarlijke producten, voeding of producten onder gecontroleerde temperatuur.'],
            ],
            [
                'title' => 'Termijnen',
                'body' => ['Overdracht aan de vervoerder voor [UITERSTE TIJD] op werkdagen, voor bestellingen die voor dat uur binnenkomen.'],
            ],
            [
                'title' => 'Aansprakelijkheid en verzekering',
                'body' => ['De goederen zijn verzekerd tot [BEDRAG] per pakket vanaf de eerste scan van de vervoerder.'],
            ],
            [
                'title' => 'Retouren',
                'body' => ['Retouren worden bij ontvangst gecontroleerd. Een verkoopbaar artikel gaat terug in voorraad. Een niet verkoopbaar artikel wordt u gemeld en apart gelegd.'],
            ],
            [
                'title' => 'Opslagduur en einde van het contract',
                'body' => ['[TE BEPALEN: slapende voorraad, opzegtermijn, terugzending van de resterende voorraad]'],
            ],
            [
                'title' => 'Tarieven en facturatie',
                'body' => ['Het geldende tarief is van toepassing. Het transport wordt doorgerekend aan het tarief van de vervoerder volgens gewicht en bestemming. [BETALINGSTERMIJN]'],
            ],
            [
                'title' => 'Toepasselijk recht',
                'body' => ['Belgisch recht. Rechtbanken van [ARRONDISSEMENT].'],
            ],
        ],
    ],
];
