// ─────────────────────────────────────────────────────────────
//  CLINIQUE LES ALIZÉS — fichier unique de personnalisation
//  Pour un client : modifier ce fichier + remplacer /public/images.
//  Site de démonstration — entreprise fictive. Aucun prix chiffré.
// ─────────────────────────────────────────────────────────────

const config = {
  marque: {
    nom: 'Clinique Les Alizés',
    court: 'Les Alizés',
    // le mot-symbole du pied de page, une entrée par ligne
    motSymbole: ['LES', 'ALIZÉS'],
    slogan: 'Clinique pluridisciplinaire',
    ville: 'Riviera 3, Abidjan',
    depuis: 2010,
  },

  couleurs: {
    marine: '#0b1a36', // cadre, texte principal, boutons
    bleu: '#87a8fa', // couleur de marque, cartes principales
    ciel: '#d3e2ff', // cartes secondaires, fonds doux
    glace: '#f2f6ff', // fond des panneaux clairs
    blanc: '#ffffff',
    menthe: '#62d49e', // urgences et « ouvert » uniquement
    vif: '#2d5be3', // liens, focus, survols
    ardoise: '#4c5a74', // texte secondaire
  },

  contact: {
    telephone: '07 00 00 00 00',
    telephoneLien: '+2250700000000',
    urgences: '07 00 00 00 01',
    urgencesLien: '+2250700000001',
    whatsapp: '2250700000000', // format international sans +
    email: 'contact@lesalizes.demo',
    adresse: 'Boulevard des Alizés, Riviera 3',
    repere: 'Après le carrefour de la pharmacie, portail bleu',
    ville: 'Cocody, Abidjan',
  },

  demo: 'Site de démonstration',

  navigation: [
    { label: 'Spécialités', ancre: '#specialites' },
    { label: 'Examens', ancre: '#examens' },
    { label: 'Nos centres', ancre: '#centres' },
    { label: 'Avis', ancre: '#avis' },
    { label: 'Infos pratiques', ancre: '#infos' },
  ],
  boutonNav: 'Prendre RDV',
  appeler: 'Appeler',

  hero: {
    image: '/images/hero.jpg',
    imageMobile: '/images/hero-mobile.jpg',
    alt: 'Soignant en tenue bleue, bras croisés, stéthoscope à la main',
    position: '50% 40%',
    positionMobile: '50% 45%',
    titre: ['Des soins', 'proches', 'de vous'],
    sousTitre: ['Rendez-vous en ligne', 'réponse en moins d’1 h'],
    puce: 'Urgences 24 h/24',
    bouton: 'Prendre rendez-vous',
  },

  // Les 4 grandes cartes sous le hero (teinte : bleu | blanc | ciel | menthe)
  poles: [
    {
      id: 'generale',
      titre: ['Médecine', 'générale'],
      texte: 'Consultations adultes et enfants, bilans de santé, suivi des maladies chroniques.',
      teinte: 'bleu',
    },
    {
      id: 'pediatrie',
      titre: ['Pédiatrie', ''],
      texte: 'Suivi du nourrisson, vaccinations, fièvres et petits bobos, dans un espace pensé pour eux.',
      teinte: 'blanc',
    },
    {
      id: 'maternite',
      titre: ['Gynécologie', 'maternité'],
      texte: 'Suivi de grossesse, échographies, consultations prénatales et post-natales.',
      teinte: 'ciel',
    },
    {
      id: 'urgences',
      titre: ['Urgences', '24 h/24'],
      texte: 'Une équipe de garde jour et nuit, 7 jours sur 7, avec un médecin sur place.',
      teinte: 'menthe',
    },
  ],

  // Toutes les spécialités proposées dans la prise de rendez-vous
  specialites: [
    { id: 'generale', label: 'Médecine générale' },
    { id: 'pediatrie', label: 'Pédiatrie' },
    { id: 'maternite', label: 'Gynécologie · maternité' },
    { id: 'cardiologie', label: 'Cardiologie' },
    { id: 'dentaire', label: 'Soins dentaires' },
    { id: 'laboratoire', label: 'Analyses · prise de sang' },
    { id: 'echographie', label: 'Échographie' },
    { id: 'urgences', label: 'Urgence non vitale' },
  ],

  experience: {
    label: 'Depuis 2010',
    titre: ['15 ans', 'à vos côtés'],
    texte:
      'Une clinique de quartier devenue une référence à Cocody : des médecins disponibles, des examens faits sur place et des résultats expliqués simplement. Ici, on prend le temps de vous écouter.',
    image: '/images/experience.jpg',
    alt: 'Médecin en blouse blanche, stéthoscope bleu autour du cou',
    chiffres: [
      { valeur: 18000, suffixe: '', label: 'patients reçus chaque année' },
      { valeur: 24, suffixe: '', label: 'médecins et spécialistes' },
      { valeur: 3, suffixe: '', label: 'centres à Abidjan' },
    ],
    engagements: ['Résultats d’analyses en 24 h', 'Dossier médical suivi', 'Équipe bilingue français · anglais'],
  },

  examens: {
    label: 'Plateau technique',
    titre: ['Examens', 'sur place'],
    texte: 'Analyses, imagerie et soins réalisés dans nos murs : pas besoin de courir d’un laboratoire à l’autre.',
    image: '/images/moniteur.jpg',
    alt: 'Moniteur médical affichant les signes vitaux',
    liste: [
      {
        id: 'laboratoire',
        titre: ['Laboratoire', 'd’analyses'],
        texte: 'Prise de sang sans rendez-vous le matin, résultats en 24 h par message.',
        image: '/images/laboratoire.jpg',
      },
      {
        id: 'echographie',
        titre: ['Échographie', ''],
        texte: 'Échographies obstétricales, abdominales et pelviennes.',
        image: '/images/echographie.jpg',
      },
      {
        id: 'cardiologie',
        titre: ['Cardiologie', ''],
        texte: 'Électrocardiogramme, suivi de la tension et bilan cardiaque.',
        image: '/images/tension.jpg',
      },
      {
        id: 'dentaire',
        titre: ['Soins', 'dentaires'],
        texte: 'Détartrage, soins des caries, extractions et prothèses.',
        image: '/images/dentaire-outils.jpg',
      },
    ],
  },

  galerie: {
    label: 'La clinique en images',
    photos: [
      { src: '/images/couloir.jpg', alt: 'Couloir lumineux avec banquettes d’attente' },
      { src: '/images/stethoscope.jpg', alt: 'Stéthoscope sur fond bleu' },
      { src: '/images/dentaire-fauteuil2.jpg', alt: 'Fauteuil dentaire blanc près d’une fenêtre' },
      { src: '/images/pediatrie-ourson.jpg', alt: 'Ourson en peluche ausculté au stéthoscope' },
      { src: '/images/tubes.jpg', alt: 'Tubes de prélèvement aux bouchons colorés' },
      { src: '/images/mains-stethoscope.jpg', alt: 'Mains d’un médecin tenant un stéthoscope' },
      { src: '/images/dentaire-salle.jpg', alt: 'Cabinet dentaire moderne et lumineux' },
      { src: '/images/blouse-bleue.jpg', alt: 'Stéthoscope accroché à une tenue bleue' },
    ],
  },

  rdv: {
    label: 'Prise de rendez-vous',
    titre: ['Votre rendez-vous', 'en 1 minute'],
    texte: 'Choisissez, envoyez : notre accueil vous confirme l’heure par WhatsApp en moins d’une heure.',
    etapes: ['Spécialité', 'Centre', 'Jour', 'Heure', 'Vos infos'],
    creneauxMatin: ['08:00', '08:30', '09:00', '09:30', '10:00', '10:30', '11:00', '11:30'],
    creneauxApresMidi: ['14:00', '14:30', '15:00', '15:30', '16:00', '16:30', '17:00', '17:30'],
    complet: 'Complet',
    champPrenom: 'Votre prénom',
    champMotif: 'Motif (facultatif)',
    recapTitre: 'Votre demande',
    vide: 'À choisir',
    bouton: 'Confirmer sur WhatsApp',
    note: 'Consultation et prise en charge : tarifs sur demande. Assurances et mutuelles acceptées.',
    intro: 'Bonjour Clinique Les Alizés, je souhaite prendre rendez-vous :',
    fin: 'Merci de me confirmer le créneau.',
  },

  centres: {
    label: 'Nos centres',
    titre: ['3 adresses', 'à Abidjan'],
    liste: [
      {
        id: 'riviera',
        nom: 'Riviera 3',
        commune: 'Cocody',
        adresse: 'Boulevard des Alizés · siège et urgences',
        image: '/images/couloir.jpg',
        alt: 'Couloir de la clinique avec banquettes',
        services: 'Toutes spécialités · urgences 24 h/24',
      },
      {
        id: 'marcory',
        nom: 'Zone 4',
        commune: 'Marcory',
        adresse: 'Rue des Flamboyants, Zone 4',
        image: '/images/dentaire-salle.jpg',
        alt: 'Cabinet dentaire lumineux',
        services: 'Dentaire · pédiatrie · médecine générale',
      },
      {
        id: 'yopougon',
        nom: 'Yopougon',
        commune: 'Maroc',
        adresse: 'Rue des Jardins, 1er étage',
        image: '/images/tubes.jpg',
        alt: 'Tubes de prélèvement au laboratoire',
        services: 'Laboratoire · échographie · médecine générale',
      },
    ],
    bouton: 'Réserver ici',
  },

  avis: {
    label: 'Avis patients',
    titre: ['Ils nous font', 'confiance'],
    note: '4,9',
    noteTexte: 'sur 5, d’après 640 avis de patients',
    onglets: [
      { id: 'general', label: 'Général' },
      { id: 'pediatrie', label: 'Pédiatrie' },
      { id: 'maternite', label: 'Maternité' },
      { id: 'dentaire', label: 'Dentaire' },
    ],
    images: {
      general: ['/images/mains-stethoscope.jpg', '/images/couloir.jpg'],
      pediatrie: ['/images/pediatrie-ourson.jpg', '/images/pediatrie-auscultation.jpg'],
      maternite: ['/images/maternite.jpg', '/images/echographie.jpg'],
      dentaire: ['/images/dentaire-fauteuil.jpg', '/images/dentaire-outils.jpg'],
    },
    liste: [
      { onglet: 'general', nom: 'Awa K.', lieu: 'Angré', texte: 'Reçue à l’heure, médecin très à l’écoute. Mes résultats d’analyses sont arrivés le lendemain par WhatsApp.' },
      { onglet: 'general', nom: 'Serge T.', lieu: 'Riviera 2', texte: 'Je suis venu un dimanche soir pour une forte fièvre. Pris en charge en vingt minutes, équipe calme et rassurante.' },
      { onglet: 'general', nom: 'Fatou D.', lieu: 'Bingerville', texte: 'Bilan complet fait dans la matinée : prise de sang, tension, consultation. Tout au même endroit, quel soulagement.' },
      { onglet: 'pediatrie', nom: 'Mariam O.', lieu: 'Cocody', texte: 'Le pédiatre a pris le temps d’expliquer chaque vaccin. Ma fille est repartie avec le sourire, et moi aussi.' },
      { onglet: 'pediatrie', nom: 'Jean-Marc A.', lieu: 'Marcory', texte: 'Salle d’attente pour les enfants, personnel patient. On ne va plus ailleurs pour nos deux garçons.' },
      { onglet: 'pediatrie', nom: 'Bintou S.', lieu: 'Yopougon', texte: 'Rendez-vous pris le matin sur WhatsApp, consultation l’après-midi même. Très pratique avec un bébé.' },
      { onglet: 'maternite', nom: 'Christelle N.', lieu: 'Palmeraie', texte: 'Tout mon suivi de grossesse ici. Les échographies sont expliquées avec douceur, j’ai toujours été rassurée.' },
      { onglet: 'maternite', nom: 'Aïcha B.', lieu: 'Riviera 3', texte: 'Une gynécologue disponible et humaine. Les rendez-vous sont respectés, on n’attend pas des heures.' },
      { onglet: 'maternite', nom: 'Estelle G.', lieu: 'Deux-Plateaux', texte: 'Suivi post-natal impeccable, et une équipe qui répond aux questions même tard le soir.' },
      { onglet: 'dentaire', nom: 'Koffi M.', lieu: 'Zone 4', texte: 'Détartrage sans douleur et conseils clairs. Le cabinet est impeccable, le matériel moderne.' },
      { onglet: 'dentaire', nom: 'Nadia Y.', lieu: 'Treichville', texte: 'J’avais peur du dentiste depuis l’enfance. Ici on m’a expliqué chaque geste, je reviens sans stress.' },
      { onglet: 'dentaire', nom: 'Ibrahim C.', lieu: 'Marcory', texte: 'Une rage de dents un samedi : reçu le jour même. Merci à toute l’équipe.' },
    ],
  },

  infos: {
    label: 'Infos pratiques',
    titre: ['Horaires', 'et accès'],
    horaires: [
      { jour: 'Lundi', heures: '07:30 – 19:00' },
      { jour: 'Mardi', heures: '07:30 – 19:00' },
      { jour: 'Mercredi', heures: '07:30 – 19:00' },
      { jour: 'Jeudi', heures: '07:30 – 19:00' },
      { jour: 'Vendredi', heures: '07:30 – 19:00' },
      { jour: 'Samedi', heures: '08:00 – 14:00' },
      { jour: 'Dimanche', heures: 'Urgences seulement' },
    ],
    // ouverture des consultations, utilisée pour « Ouvert maintenant » (0 = dimanche)
    ouverture: { 1: [7.5, 19], 2: [7.5, 19], 3: [7.5, 19], 4: [7.5, 19], 5: [7.5, 19], 6: [8, 14] },
    ouvert: 'Ouvert maintenant',
    ferme: 'Consultations fermées · urgences ouvertes',
    urgencesTitre: ['Urgences', '24 h/24'],
    urgencesTexte: 'Sept jours sur sept, un médecin de garde est sur place jour et nuit au centre de Riviera 3.',
    assurances: 'Assurances santé et mutuelles acceptées : liste et prise en charge sur demande.',
    plan: 'Voir l’itinéraire',
  },

  faq: {
    label: 'Questions fréquentes',
    titre: ['Bon', 'à savoir'],
    liste: [
      {
        q: 'Faut-il toujours prendre rendez-vous ?',
        r: 'Non. Les consultations de médecine générale et les prises de sang du matin se font aussi sans rendez-vous. Le rendez-vous vous évite simplement d’attendre.',
      },
      {
        q: 'Quels sont vos tarifs ?',
        r: 'Les tarifs dépendent de la consultation ou de l’examen. Écrivez-nous sur WhatsApp : l’accueil vous répond avec le détail et ce que couvre votre assurance.',
      },
      {
        q: 'Acceptez-vous mon assurance ?',
        r: 'Nous travaillons avec la plupart des assurances santé et mutuelles. Envoyez-nous le nom de la vôtre, nous vérifions la prise en charge avant votre venue.',
      },
      {
        q: 'Comment recevoir mes résultats d’analyses ?',
        r: 'Vos résultats sont prêts en 24 h pour la plupart des examens. Vous les recevez par message sécurisé ou vous les retirez à l’accueil.',
      },
      {
        q: 'Que faire en cas d’urgence la nuit ?',
        r: 'Venez directement au centre de Riviera 3 ou appelez la ligne d’urgence : un médecin de garde est présent 24 h/24.',
      },
    ],
  },

  contactFinal: {
    titre: ['Votre santé', 'n’attend pas'],
    texte: 'Un message suffit : nous vous trouvons un créneau aujourd’hui ou demain.',
    bouton: 'Écrire sur WhatsApp',
    message: 'Bonjour Clinique Les Alizés, je souhaite prendre rendez-vous.',
  },

  footer: {
    texte: 'Clinique pluridisciplinaire à Cocody, Marcory et Yopougon. Consultations, examens et urgences 24 h/24.',
    mentions: 'Site de démonstration · entreprise fictive · photos Unsplash',
    colonnes: [
      { titre: 'Spécialités', liens: ['Médecine générale', 'Pédiatrie', 'Gynécologie', 'Cardiologie', 'Dentaire'] },
      { titre: 'La clinique', liens: ['Nos centres', 'Examens', 'Avis patients', 'Questions fréquentes'] },
    ],
  },
}

export const lienWhatsApp = (message) =>
  `https://wa.me/${config.contact.whatsapp}?text=${encodeURIComponent(message)}`

export default config
