<?php

// Skeletons only. To be reviewed by a lawyer before going live.

return [
    'updated' => 'Dernière mise à jour : [DATE]',

    'legal' => [
        'meta' => [
            'title' => 'Mentions légales | Zendo',
            'description' => 'Informations légales de Zendo : [NOM LÉGAL], BCE [NUMÉRO], adresse et contact.',
        ],
        'title' => 'Mentions légales',
        'sections' => [
            [
                'title' => 'Éditeur du site',
                'body' => ['[NOM LÉGAL], [FORME JURIDIQUE], dont le siège est situé [ADRESSE].', 'BCE [NUMÉRO], TVA [NUMÉRO].'],
            ],
            [
                'title' => 'Contact',
                'body' => ['E-mail : [E-MAIL]', 'Téléphone : [TÉLÉPHONE]'],
            ],
            [
                'title' => 'Responsable de la publication',
                'body' => ['[PRÉNOM NOM]'],
            ],
            [
                'title' => 'Hébergeur',
                'body' => ['[NOM DE L\'HÉBERGEUR], [ADRESSE DE L\'HÉBERGEUR]'],
            ],
            [
                'title' => 'Propriété',
                'body' => ['Les textes, le logo et les images de ce site appartiennent à [NOM LÉGAL]. Toute reproduction demande notre accord écrit.'],
            ],
            [
                'title' => 'Marques citées',
                'body' => ["Zendo n'est pas affilié à TikTok. Les noms de plateformes cités sur ce site appartiennent à leurs propriétaires respectifs."],
            ],
        ],
    ],

    'privacy' => [
        'meta' => [
            'title' => 'Politique de confidentialité | Zendo',
            'description' => 'Quelles données Zendo collecte via le formulaire de devis, pourquoi, combien de temps, et comment exercer vos droits.',
        ],
        'title' => 'Politique de confidentialité',
        'sections' => [
            [
                'title' => 'Qui traite vos données',
                'body' => ['[NOM LÉGAL], [ADRESSE], BCE [NUMÉRO]. Contact : [E-MAIL].'],
            ],
            [
                'title' => 'Ce que nous collectons',
                'body' => ['Les informations que vous saisissez dans le formulaire de devis : nom, e-mail, entreprise, téléphone, canal de vente, volume de commandes, type de produits et message. Rien d\'autre.'],
            ],
            [
                'title' => 'Pourquoi',
                'body' => ['Pour vous répondre et vous envoyer un prix. Nous ne les utilisons pas pour autre chose et nous ne les vendons pas.'],
            ],
            [
                'title' => 'Combien de temps',
                'body' => ['[DURÉE], puis suppression si aucun contrat n\'est signé.'],
            ],
            [
                'title' => 'Avec qui',
                'body' => ['Personne. [Sauf hébergeur et outil d\'e-mail, à lister]'],
            ],
            [
                'title' => 'Cookies',
                'body' => ['[Aucun cookie de mesure d\'audience / liste si un outil est ajouté]'],
            ],
            [
                'title' => 'Vos droits',
                'body' => ['Vous pouvez demander l\'accès à vos données, leur correction, leur suppression, ou vous opposer à leur traitement. Écrivez à [E-MAIL].', 'Vous pouvez aussi introduire une réclamation auprès de l\'Autorité de protection des données.'],
            ],
        ],
    ],

    'terms' => [
        'meta' => [
            'title' => 'Conditions générales | Zendo',
            'description' => 'Conditions de stockage et d\'expédition chez Zendo : responsabilité, assurance, délais, retours et durée de stockage.',
        ],
        'title' => 'Conditions générales',
        'sections' => [
            [
                'title' => 'Objet',
                'body' => ['Stockage de votre marchandise, préparation de vos commandes et remise des colis au transporteur.'],
            ],
            [
                'title' => 'Réception du stock',
                'body' => ['Chaque livraison est comptée à réception. Les écarts avec votre bon de livraison vous sont signalés sous [DÉLAI].'],
            ],
            [
                'title' => 'Produits refusés',
                'body' => ['Les produits dangereux, alimentaires ou sous température contrôlée.'],
            ],
            [
                'title' => 'Délais',
                'body' => ['Remise au transporteur avant [HEURE LIMITE] les jours ouvrables, pour les commandes reçues avant cette heure.'],
            ],
            [
                'title' => 'Responsabilité et assurance',
                'body' => ['La marchandise est assurée jusqu\'à [MONTANT] par colis à partir du premier scan du transporteur.'],
            ],
            [
                'title' => 'Retours',
                'body' => ['Les retours sont contrôlés à réception. Un article revendable est remis en stock. Un article non revendable vous est signalé et mis de côté.'],
            ],
            [
                'title' => 'Durée de stockage et fin de contrat',
                'body' => ['[À DÉFINIR : stock dormant, préavis, renvoi du stock restant]'],
            ],
            [
                'title' => 'Tarifs et facturation',
                'body' => ['La grille de prix en vigueur s\'applique. Le transport est refacturé au tarif du transporteur selon le poids et la destination. [ÉCHÉANCE DE PAIEMENT]'],
            ],
            [
                'title' => 'Droit applicable',
                'body' => ['Droit belge. Tribunaux de [ARRONDISSEMENT].'],
            ],
        ],
    ],
];
