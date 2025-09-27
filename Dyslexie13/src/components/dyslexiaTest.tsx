import { useState } from 'react';
import '../assets/styles/dyslexiaTest.css';

const DyslexiaTest = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  
  const questions = [
    {
      id: 1,
      text: "Lisez-vous souvent la même phrase plusieurs fois pour la comprendre?",
      options: ["Jamais", "Rarement", "Parfois", "Souvent", "Toujours"]
    },
    {
      id: 2,
      text: "Avez-vous des difficultés à distinguer des lettres similaires comme 'b' et 'd' ou 'p' et 'q'?",
      options: ["Jamais", "Rarement", "Parfois", "Souvent", "Toujours"]
    },
    {
      id: 3,
      text: "Éprouvez-vous des difficultés à lire à voix haute?",
      options: ["Jamais", "Rarement", "Parfois", "Souvent", "Toujours"]
    },
    {
      id: 4,
      text: "Faites-vous souvent des fautes d'orthographe courantes?",
      options: ["Jamais", "Rarement", "Parfois", "Souvent", "Toujours"]
    },
    {
      id: 5,
      text: "Avez-vous du mal à suivre l'ordre des lettres dans un mot?",
      options: ["Jamais", "Rarement", "Parfois", "Souvent", "Toujours"]
    }
  ];

  const handleAnswer = (selectedOption: any) => {
    const answerScore = questions[currentQuestion].options.indexOf(selectedOption);
    setScore(score + answerScore);
    
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResult(true);
    }
  };

  const resetTest = () => {
    setCurrentQuestion(0);
    setScore(0);
    setShowResult(false);
  };

  const getResult = () => {
    const maxScore = questions.length * 4;
    const percentage = (score / maxScore) * 100;
    
    if (percentage < 30) {
      return {
        title: "Risque faible",
        description: "Vos réponses suggèrent un faible risque de dyslexie."
      };
    } else if (percentage < 60) {
      return {
        title: "Risque modéré",
        description: "Certaines de vos réponses peuvent indiquer des difficultés liées à la dyslexie."
      };
    } else {
      return {
        title: "Risque élevé",
        description: "Vos réponses suggèrent un risque élevé de dyslexie."
      };
    }
  };

  return (
    <div className="dyslexia-test">
      <h2>Test de Dépistage de la Dyslexie</h2>
      <p className="disclaimer">
        <strong>Note:</strong> Ce test est un outil de dépistage préliminaire et ne remplace pas 
        un diagnostic professionnel. Il peut vous aider à déterminer votre niveau de dyslexie.
      </p>
      
      {!showResult ? (
        <div className="question-container">
          <p className="question-text">{questions[currentQuestion].text}</p>
          <div className="options-container">
            {questions[currentQuestion].options.map((option, index) => (
              <button 
                key={index} 
                onClick={() => handleAnswer(option)}
                className="option-button"
              >
                {option}
              </button>
            ))}
          </div>
          <p className="progress">Question {currentQuestion + 1} sur {questions.length}</p>
        </div>
      ) : (
        <div className="result-container">
          <h3>Résultats du Test</h3>
          <div className="result-card">
            <h4>{getResult().title}</h4>
            <p>{getResult().description}</p>
            <p>Score: {score} / {questions.length * 4}</p>
          </div>
          <button onClick={resetTest} className="retry-button">
            Refaire le test
          </button>
        </div>
      )}
    </div>
  );
};

export default DyslexiaTest;