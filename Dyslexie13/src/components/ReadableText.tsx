import React, { useState, useEffect, useRef } from 'react';
import { useAppContext } from '../context/AppContext';

interface ReadableTextProps {
  text: string;
  showControls?: boolean;
  onReadingComplete?: () => void;
}

const ReadableText: React.FC<ReadableTextProps> = ({ text, showControls = true, onReadingComplete }) => {
  const { speakText, speakWord, stopSpeaking, settings } = useAppContext();
  const [activeWordIndex, setActiveWordIndex] = useState<number | null>(null);
  const [colors] = useState<string[]>([
    'bg-yellow-200', 'bg-blue-200', 'bg-green-200', 
    'bg-pink-200', 'bg-purple-200', 'bg-indigo-200'
  ]);
  
  const words = text.split(' ');
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  
  // Cleanup speech resources
  useEffect(() => {
    return () => {
      if (utteranceRef.current) {
        window.speechSynthesis.cancel();
        utteranceRef.current = null;
      }
    };
  }, []);

  const handleWordClick = (word: string, index: number) => {
    stopSpeaking();
    setActiveWordIndex(index);
    speakWord(word);
    
    // Clear active word after short delay
    setTimeout(() => setActiveWordIndex(null), 500);
  };
  
  const handleReadAll = () => {
    stopSpeaking();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = settings.speechRate || 1;
    utteranceRef.current = utterance;
    
    // Initialize word tracking
    let currentWord = 0;
    const wordBoundaries: { word: string; start: number; end: number }[] = [];
    
    // Create synthetic word boundaries
    let pos = 0;
    words.forEach(word => {
      const start = pos;
      const end = start + word.length;
      wordBoundaries.push({ word, start, end });
      pos = end + 1; // +1 for space
    });

    // Track speech progress
    utterance.addEventListener('boundary', (e) => {
      if (e.name !== 'word') return;
      
      const boundaryIndex = wordBoundaries.findIndex(
        b => e.charIndex >= b.start && e.charIndex < b.end
      );
      
      if (boundaryIndex !== -1 && boundaryIndex !== currentWord) {
        currentWord = boundaryIndex;
        setActiveWordIndex(boundaryIndex);
      }
    });

    utterance.addEventListener('end', () => {
      setActiveWordIndex(null);
      onReadingComplete?.();
    });

    window.speechSynthesis.speak(utterance);
    setActiveWordIndex(0);
  };
  
  const handleStopSpeaking = () => {
    stopSpeaking();
    setActiveWordIndex(null);
    if (utteranceRef.current) {
      window.speechSynthesis.cancel();
      utteranceRef.current = null;
    }
  };
  
  const getWordColor = (index: number) => {
    if (index === activeWordIndex) {
      return colors[index % colors.length];
    }
    return '';
  };

  return (
    <div className="readable-text p-5 bg-opacity-80 rounded-lg shadow-md mb-4">
      <div className="text-content mb-4 leading-relaxed">
        {words.map((word, index) => (
          <React.Fragment key={index}>
            <span 
              onClick={() => handleWordClick(word, index)}
              className={`hover:bg-blue-100 hover:text-blue-800 rounded px-0.5 py-0.5 cursor-pointer transition-colors inline-block ${
                getWordColor(index)
              } ${index === activeWordIndex ? 'scale-105 transform transition-transform' : ''}`}
              title="Cliquez pour entendre ce mot"
            >
              {word}
            </span>
            {' '}
          </React.Fragment>
        ))}
      </div>
      
      {showControls && (
        <div className="flex flex-wrap gap-2">
          <button 
            onClick={handleReadAll}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors flex items-center gap-1"
            aria-label="Lire tout le texte"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="5 3 19 12 5 21 5 3"></polygon>
            </svg>
            Lire tout
          </button>
          <button 
            onClick={handleStopSpeaking}
            className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 transition-colors flex items-center gap-1"
            aria-label="Arrêter la lecture"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="6" y="4" width="4" height="16"></rect>
              <rect x="14" y="4" width="4" height="16"></rect>
            </svg>
            Arrêter
          </button>
        </div>
      )}
    </div>
  );
};

export default ReadableText;