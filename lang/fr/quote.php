<?php

return [
    'meta' => [
        'title' => 'Demander un devis | Zendo',
        'description' => "Dites-nous ce que vous vendez et combien vous expédiez. On vous répond avec un prix pour le stockage et l'expédition depuis la Belgique.",
    ],

    'title' => 'Demandez votre devis.',
    'subtitle' => 'Deux minutes pour remplir, un prix sous [DÉLAI]. Sans engagement.',

    'aside_title' => 'Ce qui se passe ensuite',
    'steps' => [
        'On étudie votre volume et vos produits.',
        'On vous envoie un prix, transport compris.',
        'Vous envoyez votre stock, on commence.',
    ],

    'fields' => [
        'name' => 'Nom complet',
        'email' => 'E-mail',
        'company' => 'Entreprise',
        'phone' => 'Téléphone',
        'channel' => 'Canal de vente',
        'volume' => 'Commandes par mois',
        'live_volume' => 'Commandes un jour de live',
        'products' => 'Type de produits',
        'message' => 'Votre message',
    ],

    'placeholders' => [
        'name' => 'Prénom et nom',
        'email' => 'vous@exemple.com',
        'company' => 'Nom de votre entreprise',
        'phone' => 'Pour vous joindre plus vite',
        'live_volume' => 'Ex. 150',
        'products' => 'Ex. cosmétiques, accessoires',
        'message' => 'Parlez-nous de votre activité et de vos besoins.',
        'select' => 'Sélectionnez une option',
    ],

    'help' => [
        'products' => 'Poids et format moyens si vous les connaissez. Cela nous permet de chiffrer le transport.',
    ],

    'channels' => [
        'tiktok' => 'TikTok Shop',
        'shopify' => 'Shopify',
        'woocommerce' => 'WooCommerce',
        'bol' => 'Bol.com',
        'amazon' => 'Amazon',
        'multiple' => 'Plusieurs canaux',
        'other' => 'Autre',
    ],

    'volumes' => [
        'lt_300' => 'Moins de 300',
        'from_300_1500' => '300 à 1 500',
        'gt_1500' => 'Plus de 1 500',
        'unknown' => 'Je ne sais pas encore',
    ],

    'optional' => '(facultatif)',
    'consent' => "J'accepte d'être recontacté au sujet de ma demande.",
    'consent_link' => 'Politique de confidentialité',
    'submit' => 'Envoyer la demande',
    'submitting' => 'Envoi en cours',

    'success_title' => 'Demande reçue.',
    'success' => "Merci. On revient vers vous sous [DÉLAI] avec un prix. Une question d'ici là ? [E-MAIL]",

    'validation' => [
        'required' => 'Ce champ est obligatoire.',
        'email' => 'Indiquez une adresse e-mail valide.',
        'select' => 'Choisissez une option dans la liste.',
        'consent' => 'Merci de cocher cette case pour continuer.',
    ],
];
