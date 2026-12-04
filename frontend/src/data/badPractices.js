export const badPractices = [
    {
        id: 'images',
        title: 'Images non compressées',
        problem: 'Envoyer des images de 5 Mo en JPEG alors qu\'un format moderne (WebP/AVIF) suffirait.',
        consequence: 'Temps de chargement catastrophique et consommation de données mobiles inutile.',
        before: '5 000 Ko',
        after: '80 Ko',
        saving: '98 %'
    },
    {
        id: 'deps',
        title: 'Dépendances inutilisées',
        problem: 'Importer une bibliothèque JavaScript entière pour n\'utiliser qu\'une seule fonction.',
        consequence: 'Poids mort dans le navigateur, exécution ralentie, mémoire gaspillée.',
        before: '250 Ko',
        after: '2 Ko',
        saving: '99 %'
    },
    {
        id: 'fonts',
        title: 'Polices multiples',
        problem: 'Charger 4 polices Google Fonts différentes avec 6 graisses chacune.',
        consequence: 'Bloque l\'affichage du texte (FOIT) et télécharge plusieurs mégaoctets.',
        before: '1 200 Ko',
        after: '0 Ko',
        saving: '100 %'
    },
    {
        id: 'code',
        title: 'Code dupliqué',
        problem: 'Copier-coller le même bloc de code dans 10 fichiers différents.',
        consequence: 'Maintenance impossible, cache moins efficace, bugs garantis.',
        before: '150 Ko',
        after: '15 Ko',
        saving: '90 %'
    }
];