<?php

// Texts shared by every page: navigation, footer, common blocks, errors.

return [
    'nav' => [
        'home_label' => "Zendo, retour à l'accueil",
        'solutions' => 'Solutions',
        'tiktok' => 'TikTok Shop',
        'tiktok_desc' => 'Vos ventes en live, expédiées depuis la Belgique.',
        'ecommerce' => 'E-commerce',
        'ecommerce_desc' => 'Un seul stock pour tous vos canaux.',
        'method' => 'Méthode',
        'pricing' => 'Tarifs',
        'faq' => 'FAQ',
        'menu' => 'Menu',
        'close' => 'Fermer',
        'lang_label' => 'Choisir la langue',
    ],

    'cta' => 'Demander un devis',
    'prices_link' => 'Voir le détail des tarifs',

    'delivery_options' => [
        'pickup' => 'Point relais',
        'home' => 'Domicile',
    ],

    // Shared FAQ answer, referenced as ['shared' => 'vat'] in page FAQs.
    'vat' => [
        'q' => 'Que dois-je savoir sur la TVA ?',
        'a' => 'Stocker de la marchandise en Belgique peut impliquer un enregistrement à la TVA belge selon votre situation. Nous ne sommes pas comptables : faites vérifier votre cas avant de nous envoyer du stock.',
    ],

    'footer' => [
        'tagline' => 'Stockage et expédition de colis depuis la Belgique.',
        'company' => '[NOM LÉGAL], BCE [NUMÉRO]',
        'contact_title' => 'Contact',
        'address' => '[ADRESSE DU DÉPÔT]',
        'email' => '[E-MAIL]',
        'phone' => '[TÉLÉPHONE]',
        'service_title' => 'Le service',
        'legal_title' => 'Légal',
        'legal' => 'Mentions légales',
        'privacy' => 'Confidentialité',
        'terms' => 'Conditions',
        'owner' => '[NOM LÉGAL]',
        'not_affiliated' => "Zendo n'est pas affilié à TikTok.",
    ],

    'errors' => [
        'home' => "Retour à l'accueil",
        '404' => [
            'title' => "Cette page n'est pas dans nos rayons.",
            'text' => "L'adresse a peut-être changé, ou contient une faute de frappe. Le reste du site, lui, est bien rangé.",
        ],
        '500' => [
            'title' => 'Un souci de notre côté.',
            'text' => 'Réessayez dans quelques minutes. Si le problème continue, écrivez-nous à [E-MAIL].',
        ],
        '503' => [
            'title' => 'Un souci de notre côté.',
            'text' => 'Réessayez dans quelques minutes. Si le problème continue, écrivez-nous à [E-MAIL].',
        ],
    ],
];
