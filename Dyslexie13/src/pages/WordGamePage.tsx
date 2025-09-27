import React, { useState, useEffect } from 'react';
import { useAppContext } from '../context/AppContext';
import jeuxService from '../services/jeuxService';
import { WordCard } from '../models/WordCard';
import { Game } from '../models/Game';
import { progressService } from '../services/progressService';

const WordGamePage: React.FC = () => {
  const { speakWord } = useAppContext();
  const [cards, setCards] = useState<WordCard[]>([]);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [matchedPairs, setMatchedPairs] = useState<number>(0);
  const [moves, setMoves] = useState<number>(0);
  const [gameComplete, setGameComplete] = useState<boolean>(false);
  const [games, setGames] = useState<Game[]>([]);
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);

  useEffect(() => {
    document.title = "Dyslexie13 - Jeux de mots";
    const fetchGames = async () => {
      try {
        const data: Game[] = await jeuxService.getGames();
        setGames(data);
      } catch (error) {
        console.error("Erreur lors du chargement des jeux:", error);
      }
    };
    fetchGames();
  }, []);

  useEffect(() => {
    if (flippedCards.length === 2) {
      const [firstIndex, secondIndex] = flippedCards;

      setMoves(prev => prev + 1);

      if (cards[firstIndex].word === cards[secondIndex].word) {
        setCards(prevCards =>
          prevCards.map((card, index) =>
            index === firstIndex || index === secondIndex
              ? { ...card, isMatched: true }
              : card
          )
        );
        setMatchedPairs(prev => prev + 1);
        speakWord(cards[firstIndex].word);
        setFlippedCards([]);
      } else {
        setTimeout(() => {
          setCards(prevCards =>
            prevCards.map((card, index) =>
              index === firstIndex || index === secondIndex
                ? { ...card, isFlipped: false }
                : card
            )
          );
          setFlippedCards([]);
        }, 1000);
      }
    }
  }, [flippedCards, cards, speakWord]);

  useEffect(() => {
    if (selectedGame && matchedPairs === selectedGame.pairs.length && matchedPairs > 0) {
      const sendProgress = async () => {
        try {
          setGameComplete(true);
          await progressService.sendProgress('game');
        } catch (error) {
          console.error("Erreur lors de l'envoi de la progression:", error);
        }
      };
      sendProgress();
    }
  }, [matchedPairs]);

  const handleStartGame = (game: Game) => {
    setSelectedGame(game);
    resetGame(game);
  };

  const resetGame = (game: Game) => {
    const newDeck: WordCard[] = [];

    game.pairs.forEach((pair, index) => {
      newDeck.push({
        id: index * 2,
        word: pair.text,
        image: "",
        isFlipped: false,
        isMatched: false
      });
      newDeck.push({
        id: index * 2 + 1,
        word: pair.text,
        image: pair.image_url,
        isFlipped: false,
        isMatched: false
      });
    });

    const shuffledDeck = [...newDeck].sort(() => Math.random() - 0.5);
    setCards(shuffledDeck);
    setFlippedCards([]);
    setMatchedPairs(0);
    setMoves(0);
    setGameComplete(false);
  };

  const handleCardClick = (index: number) => {
    if (
      cards[index].isFlipped ||
      cards[index].isMatched ||
      flippedCards.length >= 2
    ) return;

    setCards(prevCards =>
      prevCards.map((card, i) =>
        i === index ? { ...card, isFlipped: true } : card
      )
    );

    setFlippedCards(prev => [...prev, index]);
  };

  if (!selectedGame) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-dyslexia-light-accent dark:text-dyslexia-dark-accent">Choisissez un jeu</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {games.map(game => (
            <div key={game.id} className="border rounded p-4 shadow-md">
              <h2 className="text-lg font-semibold">{game.title}</h2>
              <p className="text-sm text-gray-500 mb-2">{game.pairs.length} paire(s)</p>
              <button
                className="px-4 py-2 bg-dyslexia-light-accent dark:bg-dyslexia-dark-accent text-white rounded hover:bg-blue-700 transition"
                onClick={() => handleStartGame(game)}
              >
                Jouer
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl md:text-3xl font-bold text-blue-600 mb-2">
          {selectedGame.title}
        </h1>
        <p className="opacity-80 mb-6">Trouve les paires qui correspondent (mot et image).</p>
      </header>

      <div className="flex justify-between items-center mb-4">
        <div className="text-lg"><span className="font-medium">Paires : </span>{matchedPairs}/{selectedGame.pairs.length}</div>
        <div className="text-lg"><span className="font-medium">Coups : </span>{moves}</div>
        <button
          onClick={() => resetGame(selectedGame)}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Rejouer
        </button>
      </div>

      {gameComplete ? (
        <div className="bg-green-100 p-6 rounded-lg text-center shadow-md">
          <h2 className="text-2xl font-bold text-green-700 mb-4">Bravo !</h2>
          <p className="text-lg mb-4">Tu as trouvé toutes les paires en {moves} coups !</p>
          <button
            onClick={() => resetGame(selectedGame)}
            className="px-6 py-3 bg-green-600 text-white rounded-md hover:bg-green-700"
          >
            Rejouer
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {cards.map((card, index) => (
            <div
              key={card.id}
              onClick={() => handleCardClick(index)}
              className={`aspect-square rounded-lg shadow-md overflow-hidden transition-transform cursor-pointer transform ${card.isFlipped || card.isMatched ? 'scale-100 rotate-0' : 'bg-blue-600 scale-95 hover:scale-100'} ${card.isMatched ? 'opacity-70' : 'opacity-100'}`}
            >
              {(card.isFlipped || card.isMatched) ? (
                card.image ? (
                  <img src={card.image} alt={card.word} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center p-4">
                    <span className="text-xl md:text-2xl font-bold text-blue-600">{card.word}</span>
                  </div>
                )
              ) : (
                <div className="w-full h-full flex items-center justify-center text-white">
                  <span className="text-lg">?</span>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default WordGamePage;
