export const challengeResources = [
    // --- STRUCTURE (Obligatoire) ---
    { id: 'html', name: 'HTML Sémantique', category: 'Structure', weight: 15, required: true, desc: 'La base de toute page web.' },
    { id: 'css', name: 'CSS Vanilla', category: 'Style', weight: 25, required: true, desc: 'Mise en page légère sans framework.' },
    { id: 'js', name: 'JavaScript (ES6)', category: 'Interactivité', weight: 45, required: true, desc: 'Comportement dynamique natif.' },

    // --- OPTIONS LÉGÈRES (Bonnes pratiques) ---
    { id: 'svg', name: 'Icônes SVG', category: 'Média', weight: 12, required: false, desc: 'Icônes vectorielles légères.' },
    { id: 'system-fonts', name: 'Polices Système', category: 'Typographie', weight: 0, required: false, desc: 'Aucun téléchargement, 0 Ko.' },
    { id: 'lazy', name: 'Lazy Loading', category: 'Performance', weight: 5, required: false, desc: 'Charge les images uniquement au besoin.' },

    // --- OPTIONS LOURDES (Mauvaises pratiques) ---
    { id: 'react', name: 'React Framework', category: 'Bibliothèque', weight: 140, required: false, desc: 'Puissant mais lourd.' },
    { id: 'font-awesome', name: 'FontAwesome', category: 'Bibliothèque', weight: 310, required: false, desc: 'Une police pour toutes les icônes.' },
    { id: 'google-fonts', name: 'Google Fonts (3 polices)', category: 'Typographie', weight: 450, required: false, desc: 'Chargement externe bloquant.' },
    { id: 'hero-video', name: 'Vidéo d\'arrière-plan', category: 'Média', weight: 650, required: false, desc: 'Très beau, mais très lourd.' },
    { id: 'jquery', name: 'jQuery', category: 'Bibliothèque', weight: 85, required: false, desc: 'Ancien standard, plus vraiment utile.' },
    { id: 'carousel', name: 'Carrousel Lourd', category: 'Plugin', weight: 120, required: false, desc: 'Une lib pour faire glisser des images.' },
    { id: 'moment', name: 'Moment.js', category: 'Bibliothèque', weight: 75, required: false, desc: 'Gestion des dates (remplaçable par 2 Ko).' },
    { id: 'big-img', name: 'Image 4K non compressée', category: 'Média', weight: 800, required: false, desc: 'Le fléau des connexions mobiles.' }
];

export const BUDGET_KB = 1024; // 1 Mo = 1024 Ko