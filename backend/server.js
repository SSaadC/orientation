import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import authRoutes from './routes/auth.routes.js';

const app = express();
const PORT = process.env.PORT || 5000;

// Middlewares
app.use(cors({ origin: 'http://localhost:5173', credentials: true }));
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);

// GET /api/schools — static data extracted from the existing PHP site
app.get('/api/schools', (req, res) => {
  res.json({
    filieres: [
      {
        id: 1,
        name: 'Ingénierie',
        icon: '⚙️',
        description:
          "Le cursus classique passe par 2 ans de Classes Préparatoires aux Grandes Écoles (CPGE) suivies de 3 ans en école d'ingénieurs (comme l'EMI, l'EHTP ou l'ENSIAS) après réussite au Concours National Commun (CNC). Il existe aussi des écoles à prépa intégrée (ENSA, ENSAM).",
      },
      {
        id: 2,
        name: 'Médecine',
        icon: '🩺',
        description:
          'Le cursus dure désormais 6 ans pour obtenir le Diplôme de Docteur en Médecine (auparavant 7 ans). Il comprend des enseignements théoriques et des stages cliniques hospitaliers dès la 3ème année.',
      },
      {
        id: 3,
        name: 'Économie',
        icon: '📊',
        description:
          "À l'université (FSJES), le cursus suit le système LMD (Licence 3 ans, Master 2 ans, Doctorat). En grande école (comme l'ISCAE ou les ENCG), la formation dure 5 ans.",
      },
    ],
    ecoles: [
      {
        id: 1,
        name: 'ENSA',
        fullName: 'Écoles Nationales des Sciences Appliquées',
        category: 'Ingénierie',
        icon: '🏗️',
        description:
          'Idéales pour une formation polyvalente. 2 ans de prépa intégrée + 3 ans de cycle ingénieur. Forte présence géographique (Tanger, Agadir, Kénitra...). Débouchés : Génie civil, Informatique, Industriel.',
      },
      {
        id: 2,
        name: 'ENSAM',
        fullName: 'Arts & Métiers',
        category: 'Ingénierie',
        icon: '🔧',
        description:
          "La référence en génie mécanique et industriel. Formation très technique avec beaucoup de pratique. C'est la voie royale pour l'industrie automobile et aéronautique au Maroc.",
      },
      {
        id: 3,
        name: 'UEMF',
        fullName: 'INSA Euro-Méditerranée',
        category: 'Ingénierie',
        icon: '🌍',
        description:
          'Une ouverture internationale exceptionnelle à Fès. Diplômes reconnus en Europe, spécialisation en systèmes embarqués, IA et développement durable.',
      },
      {
        id: 4,
        name: 'FMP / FMD',
        fullName: 'Facultés de Médecine et Pharmacie / Dentaire',
        category: 'Santé',
        icon: '🏥',
        description:
          'Formation longue (6 à 7 ans) accessible sur concours après une sélection stricte sur la note du Bac. Présentes dans toutes les grandes villes universitaires.',
      },
      {
        id: 5,
        name: 'ENCG',
        fullName: 'Écoles Nationales de Commerce et Gestion',
        category: 'Commerce & Gestion',
        icon: '💼',
        description:
          "Le plus grand réseau d'écoles de commerce public (Bac+5). Tronc commun de 3 ans puis spécialisation (Marketing, Audit, Finance). Très bon taux d'insertion.",
      },
      {
        id: 6,
        name: 'ISCAE',
        fullName:
          "Institut Supérieur de Commerce et d'Administration des Entreprises",
        category: 'Commerce & Gestion',
        icon: '🏦',
        description:
          "L'école de commerce la plus prestigieuse. Accessible souvent à Bac+2, mais aussi via Licence pour les bacheliers brillants. Forme l'élite financière du pays.",
      },
      {
        id: 7,
        name: 'FGSES',
        fullName:
          'Faculty of Governance, Economics and Social Sciences (UM6P)',
        category: 'Commerce & Gestion',
        icon: '🎓',
        description:
          'Excellence en sciences politiques et économie. Un modèle international basé à Rabat pour ceux qui visent les organisations internationales et la haute administration.',
      },
    ],
    calendrier: [
      {
        ecole: 'ENSCK',
        type: 'Ingénierie',
        postulation: '10/07/26 → 13/07/26',
        concours: 'Mi-août 2026',
        lien: 'CursusSup',
      },
      {
        ecole: 'Médecine & Pharmacie',
        type: 'Santé',
        postulation: '03/06/26 → 10/07/26',
        concours: '19/07/26',
        lien: 'CursusSup',
      },
      {
        ecole: 'ENCG',
        type: 'Commerce',
        postulation: '23/06/26 → 10/07/26',
        concours: '21/07/26',
        lien: 'Tawjih',
      },
      {
        ecole: 'ENSA',
        type: 'Ingénierie',
        postulation: '20/06/26 → 10/07/26',
        concours: '22/07/26',
        lien: 'CursusSup',
      },
      {
        ecole: 'APESA',
        type: 'Ingénierie',
        postulation: '→ 11/07/26',
        concours: '20/07/26',
        lien: 'CursusSup',
      },
      {
        ecole: 'ENAM',
        type: 'Ingénierie',
        postulation: '→ 14/07/26',
        concours: '20/07/26',
        lien: 'CursusSup',
      },
      {
        ecole: 'ENA',
        type: 'Autre',
        postulation: '→ 15/07/26',
        concours: '27/07/26',
        lien: 'CursusSup',
      },
      {
        ecole: 'CPGE',
        type: 'Prépa',
        postulation: '26/05/26 → 17/06/26',
        concours: '27/07/26',
        lien: 'Moutamadriss',
      },
    ],
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
