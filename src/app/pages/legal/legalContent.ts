export type LegalSection = {
  id: string
  title: string
  paragraphs?: string[]
  bullets?: string[]
  definitions?: Array<{ label: string; value: string }>
  note?: string
}

export type LegalPageContent = {
  eyebrow: string
  title: string
  description: string
  updatedAt: string
  sections: LegalSection[]
}

const publisherDefinitions = [
  { label: 'Nom et prénom', value: 'Junior DONGMO' },
  { label: 'Nom professionnel', value: 'DONGMO Tech' },
  { label: 'Identité / Initiative', value: 'NIOR — Nouvelle Initiative Orientée Résultat' },
  { label: 'Statut', value: 'Personne physique exerçant une activité professionnelle sous une identité de marque personnelle.' },
  { label: 'Adresse', value: 'Douala, Cameroun — adresse professionnelle ou postale complète à confirmer.' },
  { label: 'Pays', value: 'Cameroun' },
  { label: 'E-mail', value: 'dongmojunior010@gmail.com' },
  { label: 'Téléphone', value: 'Non publié pour le moment — un numéro professionnel unique sera confirmé ultérieurement.' },
]

export const legalNotice: LegalPageContent = {
  eyebrow: 'Informations légales',
  title: 'Mentions légales',
  description: 'Les informations relatives à l’éditeur, à l’hébergement et à l’utilisation de ce portfolio.',
  updatedAt: '11 décembre 2026',
  sections: [
    {
      id: 'editeur',
      title: '1. Éditeur du site',
      definitions: publisherDefinitions,
      paragraphs: [
        'DONGMO Tech et NIOR sont des identités de marque utilisées dans le cadre de mon activité professionnelle. Elles ne constituent pas, à elles seules, une personne morale distincte.',
      ],
    },
    {
      id: 'publication',
      title: '2. Directeur de la publication',
      paragraphs: ['Le directeur de la publication est Junior DONGMO, éditeur du présent site.'],
    },
    {
      id: 'hebergement',
      title: '3. Hébergement du site',
      definitions: [
        { label: 'Nom de l’hébergeur', value: 'ALL-INKL.COM – Neue Medien Münnich' },
        { label: 'Propriétaire', value: 'René Münnich' },
        { label: 'Adresse', value: 'Hauptstraße 68, D-02742 Friedersdorf, Allemagne' },
        { label: 'E-mail', value: 'info@all-inkl.com' },
        { label: 'Site web', value: 'https://all-inkl.com/' },
      ],
      note: 'Les informations de l’hébergeur doivent être confirmées contre le compte d’hébergement avant publication définitive.',
    },
    {
      id: 'objet',
      title: '4. Objet du site',
      paragraphs: ['Ce site constitue un portfolio professionnel personnel destiné à présenter :'],
      bullets: [
        'Mon parcours et mon profil professionnel.',
        'Mes compétences et domaines d’expertise.',
        'Mes réalisations et projets.',
        'Les services et prestations que je propose.',
        'Les moyens de me contacter pour toute demande professionnelle.',
        'Les informations présentées sur ce site ont un caractère informatif et peuvent être modifiées à tout moment.',
      ],
    },
    {
      id: 'propriete',
      title: '5. Propriété intellectuelle',
      paragraphs: [
        'Sauf indication contraire, les éléments présents sur ce site, notamment les textes, éléments graphiques, logos, éléments de conception, présentations et contenus originaux, sont protégés par les dispositions applicables en matière de propriété intellectuelle.',
        'Toute reproduction, représentation, modification, adaptation ou exploitation, totale ou partielle, sans autorisation préalable de leur titulaire est interdite, sauf exceptions prévues par la législation applicable.',
        'Les marques, logos, bibliothèques, frameworks et autres éléments appartenant à des tiers restent la propriété de leurs titulaires respectifs.',
        'Les projets présentés dans le portfolio peuvent intégrer des technologies, ressources ou composants appartenant à des tiers.',
      ],
    },
    {
      id: 'responsabilite',
      title: '6. Responsabilité',
      paragraphs: [
        'Je m’efforce de fournir sur ce site des informations exactes, accessibles et régulièrement mises à jour.',
        'Toutefois, je ne garantis pas l’exhaustivité, l’exactitude ou l’actualité permanente de l’ensemble des informations publiées.',
        'L’éditeur ne saurait être tenu responsable des interruptions temporaires du site, des éventuelles erreurs ou omissions, ni des dommages résultant de l’utilisation des informations disponibles sur le site, dans les limites autorisées par la législation applicable.',
      ],
    },
    {
      id: 'liens',
      title: '7. Liens externes',
      paragraphs: [
        'Le site peut contenir des liens vers des plateformes et sites tiers, notamment des plateformes professionnelles, des dépôts de code et des sites présentant des projets réalisés.',
        'Ces ressources sont indépendantes du présent site. Je n’exerce aucun contrôle permanent sur leur contenu, leurs pratiques ou leurs politiques de confidentialité.',
        'La consultation de ces ressources relève de la responsabilité de l’utilisateur.',
      ],
    },
    {
      id: 'contact',
      title: '8. Contact',
      paragraphs: ['Pour toute question concernant le site, son contenu ou les présentes mentions légales, vous pouvez me contacter à l’adresse suivante : dongmojunior010@gmail.com.'],
    },
    {
      id: 'droit',
      title: '9. Droit applicable',
      paragraphs: ['Les présentes mentions légales sont soumises au droit applicable au Cameroun, sans préjudice des dispositions impératives qui pourraient s’appliquer dans le pays de résidence de l’utilisateur.'],
    },
  ],
}

export const privacyPolicy: LegalPageContent = {
  eyebrow: 'Données personnelles',
  title: 'Politique de confidentialité',
  description: 'Comment les données personnelles peuvent être traitées sur le portfolio DONGMO Tech — NIOR.',
  updatedAt: '11 décembre 2026',
  sections: [
    {
      id: 'introduction',
      title: '1. Introduction',
      paragraphs: [
        'La présente politique de confidentialité explique comment Junior DONGMO, exerçant son activité sous les identités professionnelles DONGMO Tech et NIOR, collecte, utilise, conserve et protège les données personnelles des visiteurs du présent site.',
        'La protection de votre vie privée et de vos données personnelles constitue une priorité.',
        'Cette politique est établie en tenant compte notamment de la loi camerounaise n° 2024/017 du 23 décembre 2024 relative à la protection des données à caractère personnel et, lorsque ses conditions d’application sont réunies, du Règlement général sur la protection des données (RGPD) de l’Union européenne.',
      ],
    },
    {
      id: 'responsable',
      title: '2. Responsable du traitement',
      definitions: [
        { label: 'Nom', value: 'Junior DONGMO' },
        { label: 'Identité professionnelle', value: 'DONGMO Tech — NIOR' },
        { label: 'Pays', value: 'Cameroun' },
        { label: 'Localisation', value: 'Douala, Cameroun' },
        { label: 'E-mail', value: 'dongmojunior010@gmail.com' },
        { label: 'Adresse', value: 'Adresse professionnelle ou postale complète à confirmer.' },
      ],
      paragraphs: ['Pour toute question concernant le traitement de vos données personnelles, vous pouvez écrire à cette adresse.'],
    },
    {
      id: 'donnees',
      title: '3. Données personnelles susceptibles d’être collectées',
      paragraphs: ['Dans le cadre de l’utilisation du site, différentes catégories de données peuvent être collectées selon les fonctionnalités utilisées.'],
      bullets: [
        'Données transmises volontairement : nom et prénom, adresse e-mail, sujet de la demande et contenu du message lorsque vous utilisez le formulaire de contact.',
        'Données techniques : adresse IP, type et version du navigateur, système d’exploitation, date et heure de connexion, pages consultées et informations techniques relatives aux requêtes effectuées.',
        'Il est recommandé de ne pas transmettre d’informations sensibles ou confidentielles dans le formulaire de contact.',
      ],
    },
    {
      id: 'finalites',
      title: '4. Finalités du traitement',
      bullets: [
        'Répondre aux demandes de renseignements.',
        'Traiter les demandes de devis et de prestations.',
        'Assurer le suivi des échanges professionnels.',
        'Garantir le bon fonctionnement et la sécurité du site.',
        'Détecter et prévenir les tentatives d’utilisation abusive du site.',
        'Respecter les obligations légales applicables.',
        'Les données collectées ne sont pas utilisées pour envoyer des communications publicitaires non sollicitées.',
      ],
    },
    {
      id: 'base',
      title: '5. Base juridique du traitement',
      paragraphs: ['Les traitements sont réalisés sur une base juridique appropriée, conformément à la réglementation applicable. Selon la nature de la demande et du traitement, cette base peut notamment être :'],
      bullets: ['Votre consentement, lorsqu’il est requis.', 'Les démarches précontractuelles réalisées à votre demande, notamment pour une demande de devis.', 'L’exécution d’une obligation légale.', 'L’intérêt légitime lié à la sécurité et au bon fonctionnement du site, lorsque cette base est applicable.'],
    },
    {
      id: 'formulaire',
      title: '6. Formulaire de contact et prestataires externes',
      paragraphs: [
        'Le formulaire de contact est destiné à permettre aux visiteurs de communiquer directement avec l’éditeur du site. Dans sa configuration actuelle, le site ne transmet pas les formulaires à Web3Forms : après validation, il prépare un e-mail que l’utilisateur envoie depuis sa propre messagerie.',
        'Web3Forms est envisagé pour une évolution future, mais n’est pas activé ni configuré à la date de cette politique. S’il est activé ultérieurement, les informations saisies pourront être transmises à Web3Forms afin d’être acheminées vers l’adresse e-mail de l’éditeur.',
        'Avant toute activation, les informations relatives à sa conservation, sa localisation, ses éventuels sous-traitants, aux transferts internationaux de données et aux garanties applicables devront être vérifiées et précisées dans cette politique.',
      ],
      note: 'Aucune durée de conservation propre à Web3Forms n’est applicable tant que ce service n’est pas activé.',
    },
    {
      id: 'destinataires',
      title: '7. Destinataires des données',
      bullets: ['Junior DONGMO, responsable du site et destinataire des demandes.', 'L’hébergeur du site, pour les besoins techniques de fonctionnement et de sécurité.', 'Les fournisseurs techniques strictement nécessaires au fonctionnement des services utilisés.', 'Les autorités compétentes lorsque la loi l’exige.'],
      paragraphs: ['Les données ne sont ni vendues, ni louées, ni commercialisées auprès de tiers.'],
    },
    {
      id: 'transferts',
      title: '8. Transferts internationaux de données',
      paragraphs: ['Certains prestataires techniques peuvent traiter ou héberger des données en dehors du Cameroun, notamment lorsque leurs infrastructures sont situées dans d’autres pays. Lorsque de tels transferts ont lieu, ils doivent respecter les conditions et garanties prévues par la réglementation applicable. Les informations relatives aux pays de destination et aux garanties applicables seront précisées en fonction des prestataires effectivement utilisés.'],
    },
    {
      id: 'conservation',
      title: '9. Durée de conservation',
      paragraphs: ['Les données personnelles sont conservées pendant une durée proportionnée à leur finalité. Les principes suivants sont appliqués :'],
      bullets: ['Messages du formulaire de contact : pendant la durée nécessaire au traitement de la demande et au suivi des échanges.', 'Messages reçus par e-mail : pendant la durée nécessaire au suivi de la demande et au respect des éventuelles obligations légales.', 'Données techniques et journaux de connexion : selon les durées de conservation appliquées par l’hébergeur et les nécessités de sécurité.', 'Lorsque les données ne sont plus nécessaires, elles sont supprimées ou anonymisées, sous réserve des obligations légales de conservation.'],
    },
    {
      id: 'cookies',
      title: '10. Cookies et technologies similaires',
      paragraphs: ['Le site n’a pas vocation à utiliser des cookies publicitaires ou à effectuer un suivi publicitaire des visiteurs. Des cookies ou technologies similaires strictement nécessaires au fonctionnement et à la sécurité du site peuvent être utilisés si les fonctionnalités techniques le nécessitent. Si des outils de mesure d’audience, des services de publicité ou d’autres technologies non essentielles sont ajoutés ultérieurement, leur utilisation fera l’objet des informations et mécanismes de consentement requis par la réglementation applicable.'],
    },
    {
      id: 'securite',
      title: '11. Sécurité des données',
      paragraphs: ['Des mesures techniques et organisationnelles appropriées sont mises en œuvre afin de protéger les données personnelles contre les accès non autorisés, la perte ou la destruction accidentelle, la modification non autorisée, la divulgation ou la diffusion non autorisée, et toute autre forme de traitement illicite. Ces mesures sont adaptées à la nature des données traitées et aux risques associés. Toutefois, aucun système de transmission ou de stockage électronique ne peut garantir une sécurité absolue.'],
    },
    {
      id: 'droits',
      title: '12. Vos droits',
      paragraphs: ['Conformément à la réglementation applicable, vous pouvez notamment disposer des droits suivants :'],
      bullets: ['Droit d’être informé sur le traitement de vos données.', 'Droit d’accès aux données personnelles vous concernant.', 'Droit de rectification des données inexactes ou incomplètes.', 'Droit à l’effacement lorsque les conditions légales sont réunies.', 'Droit d’opposition à certains traitements.', 'Droit de retirer votre consentement lorsque le traitement repose sur celui-ci.', 'Droit à la portabilité lorsque les conditions prévues par la réglementation sont réunies.'],
      note: 'Pour exercer vos droits, écrivez à dongmojunior010@gmail.com. Vous pouvez également saisir l’autorité compétente en matière de protection des données personnelles lorsque cela est prévu par la réglementation.',
    },
    {
      id: 'sites-tiers',
      title: '13. Liens vers des sites tiers',
      paragraphs: ['Le présent site peut contenir des liens vers des plateformes externes, notamment des services professionnels, des plateformes de développement et des sites de projets. Lorsque vous quittez ce site pour consulter une plateforme tierce, les pratiques de confidentialité de cette dernière s’appliquent. Nous vous recommandons de consulter les politiques de confidentialité de ces services avant de leur transmettre des informations personnelles.'],
    },
    {
      id: 'modifications',
      title: '14. Modifications de la politique',
      paragraphs: ['La présente politique peut être modifiée afin de tenir compte des évolutions législatives et réglementaires, de l’ajout ou de la modification de fonctionnalités, de l’utilisation de nouveaux prestataires techniques, ou de l’évolution des pratiques de collecte et de traitement des données. La date de dernière mise à jour sera indiquée en haut de cette page.'],
    },
    {
      id: 'contact',
      title: '15. Contact',
      paragraphs: ['Pour toute question relative à cette politique ou au traitement de vos données personnelles, vous pouvez contacter Junior DONGMO — DONGMO Tech / NIOR à l’adresse dongmojunior010@gmail.com. Pays : Cameroun.'],
    },
  ],
}
