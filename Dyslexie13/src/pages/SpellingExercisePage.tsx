import React, { useState, useEffect } from "react";
import { useAppContext } from "../context/AppContext";
import { orthographeService } from "../services/orthographeService";
import { Word } from "../models/Word";
import { progressService } from "../services/progressService";

const SpellingExercisePage: React.FC = () => {
  const { speakWord } = useAppContext();
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [userInput, setUserInput] = useState("");
  const [feedback, setFeedback] = useState<"correct" | "incorrect" | null>(
    null
  );
  const [showWord, setShowWord] = useState(false);
  const [score, setScore] = useState(0);
  const [spellingWords, setSpellingWords] = useState<Word[]>([]);

  const currentWord = spellingWords[currentWordIndex];

  useEffect(() => {
    document.title = "Dyslexie13 - Exercices d'orthographe";
    const fetchTexts = async () => {
      try {
        const data: Word[] = await orthographeService.getWords();
        setSpellingWords(data);
      } catch (error) {
        console.error("Erreur lors du chargement des lectures:", error);
      }
    };
    fetchTexts();
  }, []);

  // Joue le mot lorsqu'il est prêt
  useEffect(() => {
    if (!currentWord) return;
    const timer = setTimeout(() => {
      speakWord(currentWord.term);
    }, 500);
    return () => clearTimeout(timer);
  }, [currentWordIndex, speakWord, currentWord]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUserInput(e.target.value.toLowerCase());
    if (feedback) {
      setFeedback(null);
    }
  };

  const checkAnswer = () => {
    if (!currentWord) return;
    if (userInput.trim().toLowerCase() === currentWord.term.toLowerCase()) {
      setFeedback("correct");
      setScore((prev) => prev + 1);
      
      // Send progress if this is the last word and it's correct
      if (currentWordIndex === spellingWords.length - 1) {
        progressService.sendProgress('spelling');
        console.log("Tous les mots ont été terminés.");
      }
    } else {
      setFeedback("incorrect");
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && userInput.trim()) {
      checkAnswer();
    }
  };

  const nextWord = () => {
    if (currentWordIndex < spellingWords.length - 1) {
      setCurrentWordIndex((prev) => prev + 1);
      setUserInput("");
      setFeedback(null);
      setShowWord(false);
    } 
  };

  const handleHearAgain = () => {
    if (currentWord) speakWord(currentWord.term);
  };

  const handleShowWord = () => {
    setShowWord(true);
  };

  if (!currentWord) {
    return <div>Chargement...</div>;
  }

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl md:text-3xl font-bold text-blue-600 mb-2">
          Exercice d'orthographe
        </h1>
        <p className="opacity-80 mb-6">
          Écoute le mot et essaie de l'écrire correctement.
        </p>
      </header>

      <div className="bg-opacity-90 p-6 rounded-lg shadow-md">
        <div className="flex justify-between items-center mb-4">
          <span className="text-lg font-medium">
            Mot {currentWordIndex + 1}/{spellingWords.length}
          </span>
          <span className="text-lg font-medium">Score: {score}</span>
        </div>

        <div className="text-center mb-8">
          <button
            onClick={handleHearAgain}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors flex items-center gap-1 mx-auto"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
              <path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>
              <path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path>
            </svg>
            Écouter le mot
          </button>
        </div>

        <div className="mb-6">
          <label htmlFor="hint" className="block mb-2 font-medium">
            Indice :
          </label>
          <div id="hint" className="p-3 rounded-md text-center">
            {currentWord.description}
          </div>
        </div>

        <div className="mb-6">
          <label htmlFor="spelling-input" className="block mb-2 font-medium">
            Écris le mot :
          </label>
          <input
            id="spelling-input"
            type="text"
            value={userInput}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
            className={`w-full p-3 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none ${
              feedback === "correct"
                ? "border-green-500 bg-green-50"
                : feedback === "incorrect"
                ? "border-red-500 bg-red-50"
                : "border-gray-300"
            }`}
            placeholder="Tape ta réponse ici..."
            autoComplete="off"
          />
        </div>

        <div className="flex flex-wrap gap-3 justify-center">
          <button
            onClick={checkAnswer}
            disabled={!userInput.trim() || feedback !== null}
            className="px-5 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors disabled:bg-gray-400"
          >
            Vérifier
          </button>

          {feedback !== null && currentWordIndex < spellingWords.length - 1 && (
            <button
              onClick={nextWord}
              className="px-5 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
            >
              Mot suivant
            </button>
          )}

          {feedback === "incorrect" && !showWord && (
            <button
              onClick={handleShowWord}
              className="px-5 py-2 bg-amber-600 text-white rounded-md hover:bg-amber-700 transition-colors"
            >
              Voir le mot
            </button>
          )}
        </div>

        {feedback === "correct" && (
          <div className="mt-4 p-3 bg-green-100 text-green-800 rounded-md text-center animate-pulse">
            Bravo ! C'est correct !
          </div>
        )}

        {feedback === "incorrect" && (
          <div className="mt-4 p-3 bg-red-100 text-red-800 rounded-md text-center">
            Essaie encore !{" "}
            {showWord && (
              <span className="font-semibold">
                Le mot est : {currentWord.term}
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default SpellingExercisePage;
