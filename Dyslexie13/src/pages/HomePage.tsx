import React from 'react';
import { Link } from 'react-router-dom';
import ReadableText from '../components/ReadableText';
import { useAppContext } from '../context/AppContext';
import FeatureCards from '../components/FeatureCards';
import DyslexiaTest from '../components/dyslexiaTest';

const HomePage: React.FC = () => {
  const { speakText } = useAppContext();
  
  const welcomeText = "Bienvenue sur Dyslexie13, ton outil d'apprentissage pour t'aider dans ta lecture et ton écriture. Clique sur les mots pour les entendre!";

  React.useEffect(() => {
    document.title = "Dyslexie13 - Accueil";
  }, []);

  return (
    <div className="space-y-8">
      <header className="text-center mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-blue-600 mb-4">
          Dyslexie13
        </h1>
        <p className="text-xl opacity-90 max-w-3xl mx-auto">
          Ton outil pour apprendre à ton rythme
        </p>
      </header>

      <ReadableText text={welcomeText} />

      <DyslexiaTest />
      
      <FeatureCards></FeatureCards>
      
      <div className="bg-opacity-80 p-6 rounded-lg shadow-md mt-8">
        <h2 className="text-xl font-semibold mb-4">Comment utiliser Dyslexie13</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>Clique sur un mot pour l'entendre prononcé</li>
          <li>Utilise le bouton "Lire tout" pour écouter un texte complet</li>
          <li>Change la police, la taille et l'espacement du texte dans les paramètres</li>
          <li>Fais des exercices régulièrement pour progresser</li>
        </ul>
      </div>
    </div>
  );
};

interface ActivityCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  path: string;
  color: string;
}

const ActivityCard: React.FC<ActivityCardProps> = ({ 
  title, 
  description, 
  icon, 
  path, 
  color 
}) => {
  return (
    <Link 
      to={path} 
      className="block p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow"
    >
      <div className={`${color} w-16 h-16 rounded-full flex items-center justify-center mb-4`}>
        {icon}
      </div>
      <h2 className="text-xl font-bold mb-2">{title}</h2>
      <p className="opacity-80">{description}</p>
    </Link>
  );
};

export default HomePage;