import { useState } from 'react';
import { Recipe } from '../types';
import { apiRequest } from '../utils/api';
import { X } from 'lucide-react';

interface RecipeFormProps {
  recipe: Recipe | null;
  onClose: () => void;
}

export const RecipeForm = ({ recipe, onClose }: RecipeFormProps) => {
  const [title, setTitle] = useState(recipe?.title || '');
  const [chef, setChef] = useState(recipe?.chef || '');
  const [imageUrl, setImageUrl] = useState(recipe?.image_url || '');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (recipe) {
        await apiRequest(`/recipes/${recipe.id}`, {
          method: 'PATCH',
          body: JSON.stringify({
            title,
            chef,
            image_url: imageUrl,
          }),
        });
      } else {
        await apiRequest('/recipes', {
          method: 'POST',
          body: JSON.stringify({
            title,
            chef,
            image_url: imageUrl,
          }),
        });
      }
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save recipe');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-amber-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl p-8">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-gray-800">
            {recipe ? 'Edit Recipe' : 'Add New Recipe'}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
              Recipe Title
            </label>
            <input
              id="title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition"
              placeholder="e.g., Chocolate Chip Cookies"
            />
          </div>

          <div>
            <label htmlFor="chef" className="block text-sm font-medium text-gray-700 mb-2">
              Chef / Author
            </label>
            <input
              id="chef"
              type="text"
              value={chef}
              onChange={(e) => setChef(e.target.value)}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition"
              placeholder="e.g., Gordon Ramsay"
            />
          </div>

          <div>
            <label htmlFor="imageUrl" className="block text-sm font-medium text-gray-700 mb-2">
              Image URL
            </label>
            <input
              id="imageUrl"
              type="url"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition"
              placeholder="https://example.com/image.jpg"
            />
          </div>

          {imageUrl && (
            <div className="rounded-lg overflow-hidden border border-gray-200">
              <img
                src={imageUrl}
                alt="Preview"
                className="w-full h-64 object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
            </div>
          )}

          <div className="flex gap-4 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition duration-200"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-orange-700 transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Saving...' : recipe ? 'Update Recipe' : 'Add Recipe'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
