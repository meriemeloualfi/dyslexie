import { useState, useEffect } from "react";
import { contentService } from "../../services/adminService";

interface GamePair {
  text: string;
  image_url: string;
}

interface Game {
  id: string;
  title: string;
  pairs: GamePair[];
}

const Games = () => {
  const [games, setGames] = useState<Game[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingGame, setEditingGame] = useState<Game | null>(null);
  const [formData, setFormData] = useState<{
    title: string;
    pairs: GamePair[];
  }>({
    title: "",
    pairs: [{ text: "", image_url: "" }],
  });

  useEffect(() => {
    fetchGames();
  }, []);

  const fetchGames = async () => {
    try {
      const response = await contentService.getGames();
      setGames(response.data as Game[]);
    } catch (error) {
      console.error("Error fetching games:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingGame) {
        await contentService.updateGame(editingGame.id, formData);
      } else {
        await contentService.createGame(formData);
      }
      fetchGames();
      resetForm();
    } catch (error) {
      console.error("Error saving game:", error);
    }
  };

  const handleEdit = (game: Game) => {
    setEditingGame(game);
    setFormData({
      title: game.title,
      pairs: game.pairs.length > 0 ? game.pairs : [{ text: "", image_url: "" }],
    });
  };

  const handleDelete = async (id: string) => {
    if (window.confirm("Êtes-vous sûr de vouloir supprimer ce jeu ?")) {
      try {
        await contentService.deleteGame(id);
        fetchGames();
      } catch (error) {
        console.error("Error deleting game:", error);
      }
    }
  };

  const resetForm = () => {
    setEditingGame(null);
    setFormData({
      title: "",
      pairs: [{ text: "", image_url: "" }],
    });
  };

  const addPair = () => {
    setFormData(prev => ({
      ...prev,
      pairs: [...prev.pairs, { text: "", image_url: "" }]
    }));
  };

  const removePair = (index: number) => {
    setFormData(prev => ({
      ...prev,
      pairs: prev.pairs.filter((_, i) => i !== index)
    }));
  };

  const updatePair = (index: number, field: keyof GamePair, value: string) => {
    setFormData(prev => ({
      ...prev,
      pairs: prev.pairs.map((pair, i) => 
        i === index ? { ...pair, [field]: value } : pair
      )
    }));
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-semibold text-gray-900">
          Gestion des jeux
        </h1>
        <button
          onClick={resetForm}
          className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700"
        >
          Nouveau jeu
        </button>
      </div>

      {/* Game Form */}
      <div className="bg-white shadow rounded-lg p-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="title"
              className="block text-sm font-medium text-gray-700"
            >
              Titre
            </label>
            <input
              type="text"
              id="title"
              value={formData.title}
              onChange={(e) =>
                setFormData({ ...formData, title: e.target.value })
              }
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
              required
            />
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="block text-sm font-medium text-gray-700">
                Paires de mots
              </label>
              <button
                type="button"
                onClick={addPair}
                className="inline-flex items-center px-3 py-1 border border-transparent text-sm font-medium rounded-md text-white bg-green-600 hover:bg-green-700"
              >
                Ajouter une paire
              </button>
            </div>
            
            <div className="space-y-4">
              {formData.pairs.map((pair, index) => (
                <div key={index} className="flex gap-4 items-start">
                  <div className="flex-1">
                    <label className="block text-sm font-medium text-gray-700">
                      Mot
                    </label>
                    <input
                      type="text"
                      value={pair.text}
                      onChange={(e) => updatePair(index, 'text', e.target.value)}
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                      required
                    />
                  </div>
                  <div className="flex-1">
                    <label className="block text-sm font-medium text-gray-700">
                      URL de l'image
                    </label>
                    <input
                      type="text"
                      value={pair.image_url}
                      onChange={(e) => updatePair(index, 'image_url', e.target.value)}
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                      required
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => removePair(index)}
                    className="mt-6 px-3 py-1 border border-transparent text-sm font-medium rounded-md text-white bg-red-600 hover:bg-red-700"
                  >
                    Supprimer
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-end space-x-3">
            <button
              type="button"
              onClick={resetForm}
              className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700"
            >
              {editingGame ? "Mettre à jour" : "Créer"}
            </button>
          </div>
        </form>
      </div>

      {/* Games List */}
      <div className="bg-white shadow rounded-lg">
        <div className="px-4 py-5 sm:px-6">
          <h3 className="text-lg leading-6 font-medium text-gray-900">
            Liste des jeux
          </h3>
        </div>
        <div className="border-t border-gray-200">
          <ul className="divide-y divide-gray-200">
            {games.map((game) => (
              <li key={game.id} className="px-4 py-4 sm:px-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-lg font-medium text-gray-900">
                      {game.title}
                    </h4>
                    <p className="text-sm text-gray-500">
                      {game.pairs.length} paire(s)
                    </p>
                  </div>
                  <div className="flex space-x-3">
                    <button
                      onClick={() => handleEdit(game)}
                      className="text-indigo-600 hover:text-indigo-900"
                    >
                      Modifier
                    </button>
                    <button
                      onClick={() => handleDelete(game.id)}
                      className="text-red-600 hover:text-red-900"
                    >
                      Supprimer
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Games;
