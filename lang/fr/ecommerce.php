<?php

return [
    'meta' => [
        'title' => 'Stockage et expédition pour webshop en Belgique | Zendo',
        'description' => 'Shopify, WooCommerce, Bol.com, Amazon : on stocke votre marchandise et on expédie vos commandes depuis la Belgique. Retours inclus. Tarifs affichés.',
    ],

    'hero' => [
        'eyebrow' => 'Webshops et marketplaces',
        'title' => 'Stockage et expédition pour votre webshop en Belgique',
        'intro' => 'Shopify, WooCommerce, Bol.com, Amazon ou votre propre site : votre stock est chez nous, et chaque commande part depuis la Belgique.',
        'pills' => [
            'Un stock pour tous vos canaux',
            'Retours inclus',
            'Sans minimum de commandes',
        ],
    ],

    'connect' => [
        'title' => 'Connectez votre boutique.',
        'text' => 'Vos commandes arrivent chez nous automatiquement. Le numéro de suivi et le stock remontent dans votre boutique.',
        'note' => '[À CONFIRMER : liste exacte des boutiques selon la plateforme retenue]',
    ],

    'stock' => [
        'title' => 'Un seul stock pour tous vos canaux.',
        'text' => 'Vous vendez sur trois sites, votre stock est au même endroit, et chaque vente le met à jour.',
        'note' => "Fini le produit vendu deux fois parce qu'un site n'était pas à jour.",
        'channels' => ['Shopify', 'WooCommerce', 'Bol.com', 'Amazon', 'Votre site'],
        'label' => 'Un seul stock, chez Zendo',
    ],

    'returns' => [
        'title' => 'Les retours, gérés.',
        'text' => "Les retours arrivent à notre dépôt. On contrôle l'article et on le remet en stock s'il est revendable.",
        'note' => "S'il ne l'est pas, on vous prévient avec une photo et on le met de côté. [À CONFIRMER : photo systématique ou non]",
        'flow' => ['Retour reçu au dépôt', 'Article contrôlé', 'Remis en stock'],
    ],

    'delivery' => [
        'title' => "Livré là où votre client l'a demandé.",
        'text' => "Le choix fait au moment de payer sur votre boutique arrive avec la commande. On imprime l'étiquette du bon transporteur, colis par colis.",
        'note' => null,
    ],

    'b2b' => [
        'title' => 'Commandes vers des revendeurs.',
        'text' => 'Un magasin vous commande trois cartons ? On prépare aussi les envois groupés vers vos revendeurs, à côté des colis de vos clients particuliers. Même stock, même dépôt.',
        'note' => '[À CONFIRMER : seulement si vous proposez le B2B]',
    ],

    'prices' => [
        'title' => 'Les mêmes prix pour tout le monde.',
        'text' => 'Une grille unique, quel que soit le canal. Préparation à partir de 2,75 €, retour traité à partir de 2,50 €, hors transport et hors TVA.',
    ],

    'faq' => [
        'title' => 'Les questions des webshops.',
        'items' => [
            [
                'q' => 'Quelles boutiques pouvez-vous connecter ?',
                'a' => '[À COMPLÉTER]',
            ],
            [
                'q' => 'Puis-je garder mon propre transporteur ?',
                'a' => '[À DÉCIDER : « Oui. Si vous avez déjà un contrat avec un transporteur, on imprime les étiquettes sur votre compte. » ou « Pas pour l\'instant. On travaille avec [TRANSPORTEURS], ce qui nous permet de remettre tous les colis en une fois, avant [HEURE LIMITE]. »]',
            ],
            [
                'q' => 'Comment se passe un retour pour mon client ?',
                'a' => "Votre client renvoie le colis à notre adresse, selon la politique de retour de votre boutique. On contrôle l'article, on le remet en stock s'il est revendable, et on vous dit ce qu'on a reçu.",
            ],
            ['shared' => 'vat'],
        ],
    ],

    'final' => [
        'title' => 'Un seul stock pour toutes vos boutiques.',
        'text' => 'Dites-nous où vous vendez et combien vous expédiez par mois. On vous répond avec un prix sous [DÉLAI].',
    ],
];
