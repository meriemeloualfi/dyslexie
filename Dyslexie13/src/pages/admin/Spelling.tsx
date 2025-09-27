import { useState, useEffect } from 'react';
import { contentService } from '../../services/adminService';

interface SpellingWord {
  id: string;
  term: string;
  description: string;
}

const Spelling = () => {
  const [words, setWords] = useState<SpellingWord[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingWord, setEditingWord] = useState<SpellingWord | null>(null);
  const [formData, setFormData] = useState({
    term: '',
    description: '',
  });



  useEffect(() => {
    fetchWords();
  }, []);

  const fetchWords = async () => {
    try {
      const response = await contentService.getSpellingWords();
      setWords(response.data as SpellingWord[]);
    } catch (error) {
      console.error('Error fetching spelling words:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingWord) {
        await contentService.updateSpellingWord(editingWord.id, formData);
      } else {
        await contentService.createSpellingWord(formData);
      }
      fetchWords();
      resetForm();
    } catch (error) {
      console.error('Error saving spelling word:', error);
    }
  };

  const handleEdit = (word: SpellingWord) => {
    setEditingWord(word);
    setFormData({
      term: word.term,
      description: word.description
    });
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer ce mot ?')) {
      try {
        await contentService.deleteSpellingWord(id);
        fetchWords();
      } catch (error) {
        console.error('Error deleting spelling word:', error);
      }
    }
  };

  const resetForm = () => {
    setEditingWord(null);
    setFormData({
      term: '',
      description: ''
    });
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
        <h1 className="text-2xl font-semibold text-gray-900">Gestion des mots d'orthographe</h1>
        <button
          onClick={resetForm}
          className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700"
        >
          Nouveau mot
        </button>
      </div>

      {/* Word Form */}
      <div className="bg-white shadow rounded-lg p-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="word" className="block text-sm font-medium text-gray-700">
              Mot
            </label>
            <input
              type="text"
              id="word"
              value={formData.term}
              onChange={(e) => setFormData({ ...formData, term: e.target.value })}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
              required
            />
          </div>


          <div>
            <label htmlFor="category" className="block text-sm font-medium text-gray-700">
              Description
            </label>
            <input
              type="text"
              id="description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
              required
            />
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
              {editingWord ? 'Mettre à jour' : 'Créer'}
            </button>
          </div>
        </form>
      </div>

      {/* Words List */}
      <div className="bg-white shadow rounded-lg">
        <div className="px-4 py-5 sm:px-6">
          <h3 className="text-lg leading-6 font-medium text-gray-900">Liste des mots</h3>
        </div>
        <div className="border-t border-gray-200">
          <ul className="divide-y divide-gray-200">
            {words.map((word) => (
              <li key={word.id} className="px-4 py-4 sm:px-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-lg font-medium text-gray-900">{word.term}</h4>
                    <p className="text-sm text-gray-600">{word.description}</p>
                  </div>
                  <div className="flex space-x-3">
                    <button
                      onClick={() => handleEdit(word)}
                      className="text-indigo-600 hover:text-indigo-900"
                    >
                      Modifier
                    </button>
                    <button
                      onClick={() => handleDelete(word.id)}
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

export default Spelling; 