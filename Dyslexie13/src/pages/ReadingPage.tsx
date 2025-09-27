import React, { useEffect, useState } from 'react';
import ReadableText from '../components/ReadableText';
import { lecturesService } from '../services/lecturesService';
import { progressService } from '../services/progressService';

const ReadingPage: React.FC = () => {
  const [texts, setTexts] = useState<{ id: number, title: string, content: string }[]>([]);
  const [selectedText, setSelectedText] = useState<string>('');
  const [selectedTitle, setSelectedTitle] = useState<string>('');
  const [selectedId, setSelectedId] = useState<number | null>(null);

  // Titre de page
  useEffect(() => {
    document.title = "Dyslexie13 - Lecture";
  }, []);

  // Appel API pour récupérer les lectures
  useEffect(() => {
    const fetchTexts = async () => {
      try {
        const data: any = await lecturesService.getLectures();
        setTexts(data);
        if (data.length > 0) {
          setSelectedTitle(data[0].title);
          setSelectedText(data[0].content);
          setSelectedId(data[0].id);
        }
      } catch (error) {
        console.error("Erreur lors du chargement des lectures:", error);
      }
    };
    fetchTexts();
  }, []);

  const handleTextSelect = (title: string, content: string, id: number) => {
    setSelectedTitle(title);
    setSelectedText(content);
    setSelectedId(id);
  };

  const handleReadingComplete = async () => {
    if (selectedId !== null) {
      try {
        await progressService.sendProgress('reading');
      } catch (error) {
        console.error("Erreur lors de l'envoi de la progression:", error);
      }
    }
  };

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl md:text-3xl font-bold text-blue-600 mb-2">
          Lecture
        </h1>
        <p className="opacity-80 mb-6">
          Clique sur un mot pour l'entendre. Utilise le bouton "Lire tout" pour écouter le texte complet.
        </p>
      </header>

      <div className="flex flex-wrap gap-3 mb-6">
        {texts.map((text) => (
          <button
            key={text.id}
            onClick={() => handleTextSelect(text.title, text.content, text.id)}
            className={`px-4 py-2 rounded-lg transition-colors
              ${
                selectedTitle === text.title
                  ? 'bg-blue-600 text-white dark:bg-blue-500 dark:text-white'
                  : 'bg-white text-dyslexia-light-text hover:bg-blue-100 dark:bg-dyslexia-dark-card dark:text-dyslexia-dark-text dark:hover:bg-blue-900'
              }
            `}
          >
            {text.title}
          </button>
        ))}
      </div>

      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-3">{selectedTitle}</h2>
        <ReadableText text={selectedText} onReadingComplete={handleReadingComplete} />
      </div>

      <div className="bg-opacity-80 p-5 rounded-lg shadow-md">
        <h3 className="font-semibold mb-3">Astuces de lecture</h3>
        <ul className="list-disc pl-5 space-y-2">
          <li>Prends ton temps, la vitesse n'est pas importante</li>
          <li>Si un mot est difficile, clique dessus pour l'entendre</li>
          <li>Tu peux relire le texte autant de fois que nécessaire</li>
          <li>Change les paramètres d'affichage si cela t'aide à mieux lire</li>
        </ul>
      </div>
    </div>
  );
};

export default ReadingPage;
