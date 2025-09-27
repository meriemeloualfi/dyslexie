import React from 'react';
import { useAppContext } from '../context/AppContext';

const SettingsPage: React.FC = () => {
  const { settings, updateSettings, resetSettings } = useAppContext();

  React.useEffect(() => {
    document.title = "Dyslexie13 - Paramètres";
  }, []);

  // Handles font size changes
  const handleFontSizeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    updateSettings({ fontSize: parseInt(e.target.value) });
  };

  // Handles letter spacing changes
  const handleLetterSpacingChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    updateSettings({ letterSpacing: parseFloat(e.target.value) });
  };

  // Handles line height changes
  const handleLineHeightChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    updateSettings({ lineHeight: parseFloat(e.target.value) });
  };

  // Handles font type changes
  const handleFontTypeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    updateSettings({ fontType: e.target.value as any });
  };

  // Handles color theme changes
  const handleColorThemeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    updateSettings({ colorTheme: e.target.value as any });
  };

  // Handles speech rate changes
  const handleSpeechRateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    updateSettings({ speechRate: parseFloat(e.target.value) });
  };

  // Handles voice toggle
  const handleVoiceToggle = (e: React.ChangeEvent<HTMLInputElement>) => {
    updateSettings({ voiceEnabled: e.target.checked });
  };

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl md:text-3xl font-bold text-blue-600 mb-2">
          Paramètres
        </h1>
        <p className="opacity-80 mb-6">
          Personnalise l'application selon tes besoins.
        </p>
      </header>

      <div className="bg-opacity-90 p-6 rounded-lg shadow-md">
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-4 text-blue-600">Affichage du texte</h2>

          <div className="space-y-6">
            {/* Font Size */}
            <div>
              <label htmlFor="font-size" className="block mb-2 font-medium">
                Taille du texte: {settings.fontSize}px
              </label>
              <input
                id="font-size"
                type="range"
                min="14"
                max="32"
                step="1"
                value={settings.fontSize}
                onChange={handleFontSizeChange}
                className="w-full px-4 py-2 rounded-md border 
                bg-white text-dyslexia-light-text border-gray-300 
                dark:bg-dyslexia-dark-card dark:text-dyslexia-dark-text dark:border-gray-600 
                focus:outline-none focus:ring-2 focus:ring-dyslexia-light-accent dark:focus:ring-dyslexia-dark-accent
              "
              />
              <div className="flex justify-between text-sm mt-1 opacity-60">
                <span>Petit</span>
                <span>Grand</span>
              </div>
            </div>

            {/* Letter Spacing */}
            <div>
              <label htmlFor="letter-spacing" className="block mb-2 font-medium">
                Espacement des lettres: {settings.letterSpacing}
              </label>
              <input
                id="letter-spacing"
                type="range"
                min="0.5"
                max="3"
                step="0.1"
                value={settings.letterSpacing}
                onChange={handleLetterSpacingChange}
                className="w-full px-4 py-2 rounded-md border bg-white text-dyslexia-light-text border-gray-300 dark:bg-dyslexia-dark-card dark:text-dyslexia-dark-text dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-dyslexia-light-accent dark:focus:ring-dyslexia-dark-accent"
              />
              <div className="flex justify-between text-sm mt-1 opacity-60">
                <span>Serré</span>
                <span>Espacé</span>
              </div>
            </div>

            {/* Line Height */}
            <div>
              <label htmlFor="line-height" className="block mb-2 font-medium">
                Hauteur de ligne: {settings.lineHeight}
              </label>
              <input
                id="line-height"
                type="range"
                min="1"
                max="2.5"
                step="0.1"
                value={settings.lineHeight}
                onChange={handleLineHeightChange}
                className="w-full px-4 py-2 rounded-md border bg-white text-dyslexia-light-text border-gray-300 dark:bg-dyslexia-dark-card dark:text-dyslexia-dark-text dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-dyslexia-light-accent dark:focus:ring-dyslexia-dark-accent"
              />
              <div className="flex justify-between text-sm mt-1 opacity-60">
                <span>Proche</span>
                <span>Espacé</span>
              </div>
            </div>

            {/* Font Type */}
            <div>
              <label htmlFor="font-type" className="block mb-2 font-medium">
                Type de police
              </label>
              <select
                id="font-type"
                value={settings.fontType}
                onChange={handleFontTypeChange}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              >
                <option value="Arial">Arial</option>
                <option value="OpenDyslexic">OpenDyslexic</option>
                <option value="Comic Sans MS">Comic Sans MS</option>
              </select>
              <p className="text-sm mt-1 opacity-60">
                OpenDyslexic est une police spécialement conçue pour les personnes dyslexiques.
              </p>
            </div>

            {/* Color Theme */}
            <div>
              <label htmlFor="color-theme" className="block mb-2 font-medium">
                Thème de couleur
              </label>
              <select
                id="color-theme"
                value={settings.colorTheme}
                onChange={handleColorThemeChange}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              >
                <option value="light">Clair</option>
                <option value="dark">Sombre</option>
              </select>
            </div>
          </div>
        </div>

        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-4 text-blue-600">Paramètres de voix</h2>

          <div className="space-y-6">
            {/* Voice Toggle */}
            <div className="flex items-center">
              <input
                id="voice-toggle"
                type="checkbox"
                checked={settings.voiceEnabled}
                onChange={handleVoiceToggle}
                className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
              />
              <label htmlFor="voice-toggle" className="ml-2 font-medium">
                Activer la synthèse vocale
              </label>
            </div>

            {/* Speech Rate */}
            <div>
              <label htmlFor="speech-rate" className="block mb-2 font-medium">
                Vitesse de parole: {settings.speechRate}x
              </label>
              <input
                id="speech-rate"
                type="range"
                min="0.5"
                max="2"
                step="0.1"
                value={settings.speechRate}
                onChange={handleSpeechRateChange}
                className="w-full px-4 py-2 rounded-md border bg-white text-dyslexia-light-text border-gray-300 dark:bg-dyslexia-dark-card dark:text-dyslexia-dark-text dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-dyslexia-light-accent dark:focus:ring-dyslexia-dark-accent"
                disabled={!settings.voiceEnabled}
              />
              <div className="flex justify-between text-sm mt-1 opacity-60">
                <span>Lent</span>
                <span>Rapide</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-between mt-8">
          <button
            onClick={resetSettings}
            className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 transition-colors"
          >
            Réinitialiser
          </button>

          <div className="text-sm text-gray-600">
            Tes paramètres sont sauvegardés automatiquement.
          </div>
        </div>
      </div>

      <div className="p-5 rounded-lg border border-blue-200">
        <h3 className="font-semibold mb-3">Exemple de texte avec tes paramètres actuels</h3>
        <p className="mb-2">
          Ce texte montre comment les paramètres que tu as choisis affectent l'apparence de ce que tu lis.
        </p>
        <p>
          Les lettres et les mots sont plus faciles à lire quand ils sont bien espacés et dans une taille qui te convient.
        </p>
      </div>
    </div>
  );
};

export default SettingsPage;