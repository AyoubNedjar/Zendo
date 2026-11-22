<?php

return [
    'meta' => [
        'title' => 'Zendo, dépôt et expédition de colis en Belgique',
        'description' => 'On stocke votre marchandise en Belgique et on expédie vos commandes TikTok Shop, Shopify ou Bol.com. Tarifs affichés, sans minimum de commandes.',
    ],

    'hero' => [
        'title_line_1' => 'Vous vendez.',
        'title_line_2' => "On s'occupe des colis.",
        'subtitle' => 'On stocke votre marchandise en Belgique et on expédie chaque commande à votre place.',
        'subtitle_accent' => 'Le but : que vous ne touchiez plus un carton.',
        'pills' => [
            'Stock en Belgique',
            'Expédié en [DÉLAI]',
            'Sans minimum de commandes',
        ],
        'cta_secondary' => 'Voir nos tarifs',
    ],

    'problem' => [
        'title' => 'Gérer ses colis soi-même, ça mange vos journées.',
        'text' => 'Recevoir un lot de marchandise, le stocker, imprimer chaque étiquette, emballer, déposer les colis : ce sont des heures que vous ne passez pas à vendre.',
    ],

    'method' => [
        'title' => 'De votre fournisseur à la porte de votre client.',
        'subtitle' => 'Vous mettez les choses en place une fois. Ensuite, chaque commande suit le même chemin.',
        'steps' => [
            [
                'title' => 'Vous reliez votre boutique.',
                'text' => 'Une seule fois. Vos commandes arrivent ensuite chez nous automatiquement. [À CONFIRMER selon la plateforme de gestion retenue]',
            ],
            [
                'title' => 'Vous envoyez votre stock.',
                'text' => 'Votre fournisseur livre à notre adresse. On compte, on étiquette chaque article et on vous confirme les quantités.',
            ],
            [
                'title' => 'On prépare chaque commande.',
                'text' => "Chaque article est scanné avant l'emballage : le mauvais produit ne part pas.",
            ],
            [
                'title' => 'On expédie, vous suivez.',
                'text' => 'Le colis part avant [HEURE LIMITE]. Le suivi et votre stock remontent dans votre boutique.',
            ],
        ],
    ],

    'included' => [
        'title' => 'Ce qui est compris',
        'subtitle' => "Pas de ligne surprise sur la facture. Voici ce que couvre le prix, et ce qui n'en fait pas partie.",
        'left_title' => 'Compris dans chaque commande',
        'left_items' => [
            'Réception et contrôle de votre marchandise',
            'Stockage par référence, avec emplacement identifié',
            'Prélèvement et contrôle par scan',
            'Emballage et carton fourni',
            "Étiquette d'expédition",
            'Remise au transporteur',
            'Traitement des retours',
        ],
        'right_title' => 'Facturé à part ou non pris en charge',
        'right_items' => [
            'Le transport, au tarif du transporteur selon le poids et la destination',
            'Les produits dangereux, alimentaires ou sous température contrôlée',
            'Les emballages personnalisés, sur demande',
        ],
    ],

    'delivery' => [
        'title' => 'Le choix de livraison de vos clients, respecté.',
        'text' => "Vos clients choisissent le point relais ou la livraison à domicile au moment de l'achat. L'information arrive avec la commande, on imprime la bonne étiquette.",
        'note' => 'Transporteurs : [À COMPLÉTER : bpost, DPD, GLS…]',
    ],

    'pricing' => [
        'title' => 'Des prix affichés, sans devis obligatoire.',
        'subtitle' => 'Tarifs de lancement, hors transport et hors TVA.',
        'badge' => 'Le plus choisi',
        'features' => [
            'prep' => 'Préparation, 1er article',
            'extra' => 'Article supplémentaire',
            'storage' => 'Stockage, par palette et par mois',
            'return' => 'Retour traité',
        ],
        'plans' => [
            [
                'name' => 'Starter',
                'range' => '0 à 300 commandes/mois',
                'prep' => '3,75 €',
                'extra' => '+0,60 €',
                'storage' => '15 €',
                'return' => '3,50 €',
            ],
            [
                'name' => 'Pro',
                'range' => '301 à 1 500 commandes/mois',
                'prep' => '3,25 €',
                'extra' => '+0,50 €',
                'storage' => '12 €',
                'return' => '3,00 €',
                'featured' => true,
            ],
            [
                'name' => 'Business',
                'range' => 'plus de 1 500 commandes/mois',
                'prep' => '2,75 €',
                'extra' => '+0,40 €',
                'storage' => '10 €',
                'return' => '2,50 €',
            ],
        ],
        'footnote' => 'Sans minimum de commandes. Sans frais de mise en route. Le transport est facturé selon le poids et la destination.',
    ],

    'audience' => [
        'title' => 'Vous vendez en live ou sur un webshop ?',
        'subtitle' => 'Le dépôt est le même. La façon de travailler change un peu : choisissez votre cas.',
        'tiktok' => [
            'title' => 'Vendeurs TikTok Shop',
            'text' => "TikTok ne propose pas encore d'entrepôt en Belgique. On le fait pour vous.",
            'link' => 'Fulfilment TikTok Shop',
        ],
        'ecommerce' => [
            'title' => 'Webshops et marketplaces',
            'text' => 'Shopify, WooCommerce, Bol.com, Amazon : un seul stock pour tous vos canaux.',
            'link' => 'Fulfilment e-commerce',
        ],
    ],

    'team' => [
        'title' => 'Deux personnes, un dépôt en Belgique.',
        'text' => "Zendo, c'est [PRÉNOM], développeur, qui construit nos outils, et [PRÉNOM], responsable de production en usine, qui organise le stock et les expéditions.",
        'closing' => "Quand vous nous écrivez, c'est l'un de nous deux qui vous répond.",
        'facts' => [
            'Dépôt de [X] m² à [COMMUNE]',
            "Remise au transporteur jusqu'à [HEURE] en semaine",
            "Marchandise assurée jusqu'à [MONTANT] par colis",
            '[NOM LÉGAL], BCE [NUMÉRO], TVA [NUMÉRO]',
        ],
        'photos' => [
            [
                'placeholder' => '[PHOTO : vous deux]',
                'alt' => '[PRÉNOM] et [PRÉNOM], les deux fondateurs de Zendo, dans le dépôt',
            ],
            [
                'placeholder' => '[PHOTO : le dépôt]',
                'alt' => 'Les rayonnages du dépôt Zendo à [COMMUNE]',
            ],
        ],
    ],

    'faq' => [
        'title' => "Les questions qu'on nous pose avant de commencer.",
        'items' => [
            [
                'q' => 'Dois-je être basé en Belgique ?',
                'a' => 'Non. Votre marchandise arrive chez nous, où que vous soyez.',
            ],
            [
                'q' => 'Comment ma marchandise arrive-t-elle chez vous ?',
                'a' => 'Votre fournisseur livre à notre adresse, en cartons ou en palettes. On réceptionne, on compte et on vous confirme les quantités.',
            ],
            ['shared' => 'vat'],
            [
                'q' => 'Que se passe-t-il si un colis est perdu ou abîmé ?',
                'a' => "La marchandise est assurée jusqu'à [MONTANT] par colis à partir du premier scan du transporteur.",
            ],
            [
                'q' => 'Que deviennent les colis non retirés en point relais ?',
                'a' => "Ils reviennent à notre dépôt. On les contrôle et on remet l'article en stock.",
            ],
            [
                'q' => 'Zendo est-il lié à TikTok ?',
                'a' => 'Non. Zendo est un service indépendant, sans aucun lien avec TikTok.',
            ],
            [
                'q' => 'Combien coûte le transport ?',
                'a' => 'Il dépend du poids du colis et de sa destination, au tarif du transporteur. Envoyez-nous le poids et le format de vos colis habituels : le prix exact figure dans votre devis.',
            ],
            [
                'q' => 'Quels produits refusez-vous ?',
                'a' => "Les produits dangereux, alimentaires ou sous température contrôlée. Un doute sur un article ? Dites-le dans votre demande de devis, on vous répond avant que vous n'envoyiez quoi que ce soit.",
            ],
            [
                'q' => 'Suis-je engagé sur une durée ?',
                'a' => "[À DÉCIDER : sans engagement, ou préavis de X jours]. Si vous arrêtez, on vous renvoie le stock restant à l'adresse de votre choix [frais à définir].",
            ],
            [
                'q' => 'Où est-ce que je vois mon stock ?',
                'a' => "Dans votre boutique : le stock et les numéros de suivi s'y mettent à jour. [À CONFIRMER selon la plateforme de gestion retenue]",
            ],
        ],
    ],

    'final' => [
        'title' => 'Prêt à ne plus toucher un carton ?',
        'text' => 'Dites-nous ce que vous vendez et combien vous expédiez. On vous répond avec un prix sous [DÉLAI].',
    ],
];
