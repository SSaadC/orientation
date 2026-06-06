import { useState } from 'react';
import { Link } from 'react-router-dom';

const questions = [
  {
    question: "Quelles matières vous passionnent le plus ?",
    options: [
      { text: "Mathématiques, Physique et technologies", filiere: "Ingénierie" },
      { text: "Biologie, Chimie et sciences de la vie", filiere: "Médecine" },
      { text: "Économie, Droit et sciences humaines", filiere: "Économie" }
    ]
  },
  {
    question: "Quel environnement de travail vous attire le plus ?",
    options: [
      { text: "Laboratoire, chantier ou bureau d'études", filiere: "Ingénierie" },
      { text: "Hôpital, clinique ou centre de recherche médicale", filiere: "Médecine" },
      { text: "Bureau d'entreprise, banque ou organisation internationale", filiere: "Économie" }
    ]
  },
  {
    question: "Quel est votre objectif professionnel principal ?",
    options: [
      { text: "Construire, innover et résoudre des problèmes techniques", filiere: "Ingénierie" },
      { text: "Soigner, accompagner et sauver des vies", filiere: "Médecine" },
      { text: "Gérer, diriger et développer des stratégies", filiere: "Économie" }
    ]
  }
];

const filiereDetails = {
  'Ingénierie': {
    icon: '⚙️',
    description: "Vous avez un esprit analytique et une passion pour la technologie. Les écoles d'ingénieurs comme l'EMI, l'ENSIAS ou l'EHTP vous correspondent parfaitement. Envisagez les CPGE ou les ENSA pour commencer votre parcours."
  },
  'Médecine': {
    icon: '🩺',
    description: "Vous avez une vocation pour les sciences de la vie et le soin des autres. La Faculté de Médecine est votre voie idéale. Préparez-vous au concours d'accès et envisagez un cursus de 6 ans pour obtenir votre doctorat."
  },
  'Économie': {
    icon: '📊',
    description: "Vous êtes attiré par le monde des affaires et la gestion. L'ISCAE, les ENCG ou les FSJES vous offrent d'excellentes perspectives. Le système LMD ou les grandes écoles de commerce sont faits pour vous."
  }
};

const Quiz = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [showResult, setShowResult] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);
  const [animating, setAnimating] = useState(false);

  const handleOptionClick = (option) => {
    setSelectedOption(option);
    
    setTimeout(() => {
      const newAnswers = [...answers, option.filiere];
      setAnswers(newAnswers);
      
      if (currentQuestion < questions.length - 1) {
        setAnimating(true);
        setTimeout(() => {
          setCurrentQuestion(currentQuestion + 1);
          setSelectedOption(null);
          setAnimating(false);
        }, 300);
      } else {
        setShowResult(true);
      }
    }, 500);
  };

  const getResult = () => {
    const count = {};
    answers.forEach(a => { count[a] = (count[a] || 0) + 1; });
    return Object.entries(count).reduce((a, b) => a[1] >= b[1] ? a : b)[0];
  };

  const handleRetake = () => {
    setCurrentQuestion(0);
    setAnswers([]);
    setShowResult(false);
    setSelectedOption(null);
    setAnimating(false);
  };

  if (showResult) {
    const result = getResult();
    const details = filiereDetails[result];

    return (
      <div className="page">
        <div className="quiz-container">
          <div className="quiz-result">
            <div className="glass-card" style={{ padding: '3rem' }}>
              <div className="quiz-result-icon">{details.icon}</div>
              <h2 className="gradient-text">Votre filière recommandée</h2>
              <h3 style={{ fontSize: '2rem', margin: '1rem 0' }}>{result}</h3>
              <p style={{ fontSize: '1.1rem', lineHeight: '1.8', maxWidth: '500px', margin: '0 auto 2rem' }}>
                {details.description}
              </p>
              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                <button onClick={handleRetake} className="btn btn-secondary">
                  🔄 Refaire le Quiz
                </button>
                <Link to="/dashboard" className="btn btn-primary">
                  📊 Aller au Dashboard
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="quiz-container">
        <div className="section-header" style={{ marginBottom: '2rem' }}>
          <h2 className="gradient-text">Quiz d'Orientation</h2>
          <p>Répondez à 3 questions pour découvrir votre filière idéale</p>
        </div>

        {/* Progress Bar */}
        <div className="quiz-progress">
          {questions.map((_, idx) => (
            <div 
              key={idx} 
              className={`quiz-progress-bar ${idx <= currentQuestion ? 'active' : ''}`}
            />
          ))}
        </div>

        {/* Question */}
        <div 
          className="quiz-question"
          style={animating 
            ? { opacity: 0, transform: 'translateX(-30px)', transition: 'all 0.3s ease' } 
            : { opacity: 1, transform: 'translateX(0)', transition: 'all 0.3s ease' }
          }
        >
          <p style={{ color: 'var(--text-muted)', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
            Question {currentQuestion + 1} sur {questions.length}
          </p>
          <h2>{questions[currentQuestion].question}</h2>
          <div className="quiz-options">
            {questions[currentQuestion].options.map((option, idx) => (
              <button
                key={idx}
                className={`quiz-option ${selectedOption === option ? 'selected' : ''}`}
                onClick={() => handleOptionClick(option)}
                disabled={selectedOption !== null}
              >
                {option.text}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Quiz;
