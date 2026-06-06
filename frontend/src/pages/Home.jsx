import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../services/api';

// Fallback data in case API is unavailable
const fallbackSchools = [
  {
    category: "Écoles d'Ingénieurs",
    schools: [
      { logo: '/images/ensa.png', name: 'ENSA', fullName: 'Écoles Nationales des Sciences Appliquées', description: 'Réseau d\'écoles avec prépa intégrée, accessibles post-bac.' },
      { logo: '/images/ensam.png', name: 'ENSAM', fullName: 'École Nationale Supérieure des Arts et Métiers', description: 'Formation d\'ingénieurs Arts et Métiers.' },
      { logo: '/images/um6p.png', name: 'UM6P', fullName: 'Université Mohammed VI Polytechnique', description: 'Institution axée sur la recherche appliquée et l\'innovation.' },
      { logo: '/images/UEMF.jpg', name: 'UEMF', fullName: 'Université Euromed de Fès', description: 'Établissement d\'excellence pour l\'ingénierie et l\'innovation.' },
    ]
  },
  {
    category: 'Médecine & Santé',
    schools: [
      { logo: '/images/fmpc.jpg', name: 'FMP', fullName: 'Faculté de Médecine et de Pharmacie', description: 'Formation de 6 ans en médecine générale et spécialisée.' },
      { logo: '/images/med.png', name: 'FMD', fullName: 'Faculté de Médecine Dentaire', description: 'Cursus spécialisé pour les futurs médecins dentistes.' },
    ]
  },
  {
    category: 'Commerce & Gestion',
    schools: [
      { logo: '/images/iscae.png', name: 'ISCAE', fullName: "Institut Supérieur de Commerce et d'Administration des Entreprises", description: 'Grande école de commerce et management au Maroc.' },
      { logo: '/images/encg.png', name: 'ENCG', fullName: 'Écoles Nationales de Commerce et de Gestion', description: 'Réseau de 10 écoles formant les managers de demain.' },
      { logo: '/images/fgses.png', name: 'FGSES', fullName: 'Faculté de Gouvernance (UM6P)', description: 'Pôle d\'excellence en sciences économiques et sociales.' },
    ]
  }
];

const fallbackCalendar = [
  { ecole: 'ENSA (Réseau)', postulation: 'Avril–Mai 2026', concours: 'Juillet 2026', lien: 'https://www.ensa.ac.ma' },
  { ecole: 'ENSIAS', postulation: 'Avril–Mai 2026', concours: 'Juillet 2026 (CNC)', lien: 'https://www.ensias.ma' },
  { ecole: 'EMI', postulation: 'Avril–Mai 2026', concours: 'Juillet 2026 (CNC)', lien: 'https://www.emi.ac.ma' },
  { ecole: 'Médecine (FMPM/FMPF)', postulation: 'Juillet 2026', concours: 'Septembre 2026', lien: 'https://www.enssup.gov.ma' },
  { ecole: 'ENCG (Réseau)', postulation: 'Mai–Juin 2026', concours: 'Juillet 2026 (TAFEM)', lien: 'https://www.encg.ma' },
  { ecole: 'ISCAE', postulation: 'Mai 2026', concours: 'Juin–Juillet 2026', lien: 'https://www.iscae.ma' },
];

const Home = () => {
  const [schools, setSchools] = useState([]);
  const [calendar, setCalendar] = useState(fallbackCalendar);
  const [schoolsLoading, setSchoolsLoading] = useState(true);

  useEffect(() => {
    const fetchSchools = async () => {
      try {
        const res = await API.get('/schools');
        if (res.data && res.data.length > 0) {
          const grouped = res.data.reduce((acc, school) => {
            const cat = school.category || 'Autres';
            if (!acc[cat]) acc[cat] = [];
            acc[cat].push(school);
            return acc;
          }, {});
          const formatted = Object.entries(grouped).map(([category, schools]) => ({
            category,
            schools
          }));
          setSchools(formatted);
        } else {
          setSchools(fallbackSchools);
        }
      } catch (err) {
        console.log('Using fallback school data');
        setSchools(fallbackSchools);
      } finally {
        setSchoolsLoading(false);
      }
    };

    const fetchCalendar = async () => {
      try {
        const res = await API.get('/calendar');
        if (res.data && res.data.length > 0) {
          setCalendar(res.data);
        }
      } catch (err) {
        console.log('Using fallback calendar data');
      }
    };

    fetchSchools();
    fetchCalendar();
  }, []);

  // Intersection Observer for scroll animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll('.animate-on-scroll');
    elements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, [schools]);

  return (
    <div className="home-page">
      {/* ==================== HERO SECTION ==================== */}
      <section className="hero">
        <div className="hero-decoration"></div>
        <div className="hero-decoration"></div>
        <div className="hero-decoration"></div>
        <div className="hero-content">
          <h1>
            <span className="gradient-text">Bienvenue sur Orientation !</span>
          </h1>
          <p>
            Le baccalauréat est une étape clé, mais choisir sa voie post-bac peut sembler un défi. 
            Notre mission est de simplifier ce processus pour tous les bacheliers marocains. 
            Explorez nos guides, découvrez les filières et prenez la meilleure décision pour votre parcours !
          </p>
          <a href="#calendrier" onClick={(e) => {
            e.preventDefault();
            document.getElementById('calendrier')?.scrollIntoView({ behavior: 'smooth' });
          }} className="btn btn-primary btn-lg">
            Découvrir les Concours ✨
          </a>
        </div>
      </section>

      {/* ==================== FORMATIONS SECTION ==================== */}
      <section className="section" id="formations">
        <div className="container">
          <div className="section-header animate-on-scroll">
            <h2 className="gradient-text">Les Grandes Filières</h2>
            <p>Découvrez les trois principales voies d'excellence au Maroc</p>
          </div>
          <div className="grid-3">
            <div className="glass-card formation-card animate-on-scroll">
              <div className="formation-icon">⚙️</div>
              <h3>Ingénierie</h3>
              <p>
                Le cursus classique passe par 2 ans de Classes Préparatoires aux Grandes Écoles (CPGE) 
                suivies de 3 ans en école d'ingénieurs (comme l'EMI, l'EHTP ou l'ENSIAS) après réussite 
                au Concours National Commun (CNC). Il existe aussi des écoles à prépa intégrée (ENSA, ENSAM).
              </p>
            </div>
            <div className="glass-card formation-card animate-on-scroll">
              <div className="formation-icon">🩺</div>
              <h3>Médecine</h3>
              <p>
                Le cursus dure désormais 6 ans pour obtenir le Diplôme de Docteur en Médecine 
                (auparavant 7 ans). Il comprend des enseignements théoriques et des stages cliniques 
                hospitaliers dès la 3ème année.
              </p>
            </div>
            <div className="glass-card formation-card animate-on-scroll">
              <div className="formation-icon">📊</div>
              <h3>Économie</h3>
              <p>
                À l'université (FSJES), le cursus suit le système LMD (Licence 3 ans, Master 2 ans, Doctorat). 
                En grande école (comme l'ISCAE ou les ENCG), la formation dure 5 ans.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== ÉCOLES SECTION ==================== */}
      <section className="section" id="ecoles" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <div className="section-header animate-on-scroll">
            <h2 className="gradient-text">Les Écoles & Universités</h2>
            <p>Explorez les établissements d'enseignement supérieur au Maroc</p>
          </div>
          {schoolsLoading ? (
            <div style={{ textAlign: 'center' }}>
              <div className="loading-spinner" style={{ margin: '0 auto' }}></div>
            </div>
          ) : (
            schools.map((group, idx) => (
              <div key={idx} className="school-category animate-on-scroll">
                <h3 className="gradient-text">{group.category}</h3>
                <div className="grid-3">
                  {group.schools.map((school, sIdx) => (
                    <div key={sIdx} className="glass-card school-card">
                      {school.logo ? (
                        <img src={school.logo} alt={school.name} className="school-logo" />
                      ) : (
                        <div className="school-icon">{school.icon || '🎓'}</div>
                      )}
                      <h4>{school.name}</h4>
                      <p className="school-fullname">{school.fullName}</p>
                      <p>{school.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      {/* ==================== CALENDRIER SECTION ==================== */}
      <section className="section" id="calendrier">
        <div className="container">
          <div className="section-header animate-on-scroll">
            <h2 className="gradient-text">Calendrier des Concours</h2>
            <p>Dates clés pour les inscriptions et examens 2026</p>
          </div>
          <div className="table-container animate-on-scroll">
            <table>
              <thead>
                <tr>
                  <th>École / Formation</th>
                  <th>Postulation</th>
                  <th>Concours Écrit</th>
                  <th>Lien Officiel</th>
                </tr>
              </thead>
              <tbody>
                {calendar.map((item, idx) => (
                  <tr key={idx}>
                    <td style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{item.ecole}</td>
                    <td>{item.postulation}</td>
                    <td>{item.concours}</td>
                    <td>
                      <a href={item.lien} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm">
                        Visiter ↗
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ==================== RESSOURCES SECTION ==================== */}
      <section className="section" id="ressources" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <div className="section-header animate-on-scroll">
            <h2 className="gradient-text">Ressources Utiles</h2>
            <p>Tout ce dont vous avez besoin pour préparer vos concours</p>
          </div>
          <div className="grid-3">
            <div className="glass-card resource-card animate-on-scroll">
              <div className="resource-icon">📄</div>
              <h3>Annales & Examens</h3>
              <p>Téléchargez les packs PDF (Maths, PC) sur 9rayti.com ou AlloSchool.</p>
            </div>
            <div className="glass-card resource-card animate-on-scroll">
              <div className="resource-icon">🎬</div>
              <h3>Chaînes YouTube</h3>
              <p>Prof Chargui (Physique) et Bac Maroc (Maths) pour déjouer les pièges.</p>
            </div>
            <div className="glass-card resource-card animate-on-scroll">
              <div className="resource-icon">🔗</div>
              <h3>Portails Officiels</h3>
              <p>Suivez Cursussup.gov.ma et Tawjihnet.net pour les annonces en temps réel.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== CONSEILS SECTION ==================== */}
      <section className="section" id="conseils">
        <div className="container">
          <div className="section-header animate-on-scroll">
            <h2 className="gradient-text">Conseils Pratiques</h2>
            <p>Nos recommandations pour maximiser vos chances de réussite</p>
          </div>
          <div className="animate-on-scroll" style={{ maxWidth: '700px', margin: '0 auto' }}>
            <div className="conseil-item">
              <div className="conseil-number">1</div>
              <div className="conseil-content">
                <h4>Diversifiez vos choix</h4>
                <p>Ne visez pas qu'une seule école. Prévoyez un Plan B (FST, EST).</p>
              </div>
            </div>
            <div className="conseil-item">
              <div className="conseil-number">2</div>
              <div className="conseil-content">
                <h4>Dossier Prêt</h4>
                <p>Scannez votre CIN et relevés de notes dès maintenant.</p>
              </div>
            </div>
            <div className="conseil-item">
              <div className="conseil-number">3</div>
              <div className="conseil-content">
                <h4>Gestion du Temps</h4>
                <p>Entraînez-vous 3h/jour sur des QCM juste après le Bac.</p>
              </div>
            </div>
            <div className="conseil-item">
              <div className="conseil-number">4</div>
              <div className="conseil-content">
                <h4>Bourse</h4>
                <p>Beaucoup d'élèves oublient de postuler aux bourses (Minhaty, bourses de mérite), essayez de marquer les dates pour ne pas perdre cette opportunité.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
