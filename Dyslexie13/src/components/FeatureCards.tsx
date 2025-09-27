import { BookOpen, Volume2, Puzzle, UserCheck } from 'lucide-react';

const features = [
  {
    title: 'Lecture vocale',
    description: 'Écoutez les textes pédagogiques grâce à la synthèse vocale intégrée.',
    icon: <Volume2 size={24} className="text-dyslexia-light-accent dark:text-dyslexia-dark-accent" />,
    href: '/reading',
  },
  {
    title: 'Jeux éducatifs',
    description: 'Apprenez de manière ludique à travers des jeux interactifs adaptés.',
    icon: <Puzzle size={24} className="text-dyslexia-light-accent dark:text-dyslexia-dark-accent" />,
    href: '/word-game',
  },
  {
    title: 'Orthographe',
    description: 'Accédez à des contenus adaptés à votre niveau et préférences pour améliorer ton orthographe.',
    icon: <BookOpen size={24} className="text-dyslexia-light-accent dark:text-dyslexia-dark-accent" />,
    href: '/spelling',
  },
  {
    title: 'Paramètres',
    description: "Personnalise l'application selon tes besoins à tout moment.",
    icon: <UserCheck size={24} className="text-dyslexia-light-accent dark:text-dyslexia-dark-accent" />,
    href: '/settings',
  },
];

export default function FeatureCards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-4">
      <a
        href={features[0].href}
        className="flex items-start gap-4 bg-dyslexia-light-card dark:bg-dyslexia-dark-card text-dyslexia-light-text dark:text-dyslexia-dark-text p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-gray-200 dark:border-gray-700 col-span-1 sm:col-span-2 lg:col-span-3"
      >
        <div className="flex-shrink-0 w-12 h-12 rounded-full bg-dyslexia-light-active dark:bg-dyslexia-dark-active flex items-center justify-center shadow-inner">
          {features[0].icon}
        </div>
        <div>
          <h3 className="text-lg font-semibold mb-1">{features[0].title}</h3>
          <p className="text-sm text-dyslexia-light-secondaryText dark:text-dyslexia-dark-secondaryText">
            {features[0].description}
          </p>
        </div>
      </a>

      <a
        href={features[1].href}
        className="flex items-start gap-4 bg-dyslexia-light-card dark:bg-dyslexia-dark-card text-dyslexia-light-text dark:text-dyslexia-dark-text p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-gray-200 dark:border-gray-700 col-span-1"
      >
        <div className="flex-shrink-0 w-12 h-12 rounded-full bg-dyslexia-light-active dark:bg-dyslexia-dark-active flex items-center justify-center shadow-inner">
          {features[1].icon}
        </div>
        <div>
          <h3 className="text-lg font-semibold mb-1">{features[1].title}</h3>
          <p className="text-sm text-dyslexia-light-secondaryText dark:text-dyslexia-dark-secondaryText">
            {features[1].description}
          </p>
        </div>
      </a>

      <div className="flex flex-col gap-6 col-span-1 sm:col-span-1 lg:col-span-2">
        {[features[2], features[3]].map((feature, index) => (
          <a
            key={index}
            href={feature.href}
            className="flex items-start gap-4 bg-dyslexia-light-card dark:bg-dyslexia-dark-card text-dyslexia-light-text dark:text-dyslexia-dark-text p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-gray-200 dark:border-gray-700"
          >
            <div className="flex-shrink-0 w-12 h-12 rounded-full bg-dyslexia-light-active dark:bg-dyslexia-dark-active flex items-center justify-center shadow-inner">
              {feature.icon}
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-1">{feature.title}</h3>
              <p className="text-sm text-dyslexia-light-secondaryText dark:text-dyslexia-dark-secondaryText">
                {feature.description}
              </p>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
