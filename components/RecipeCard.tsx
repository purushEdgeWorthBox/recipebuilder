import Link from 'next/link';
import { ChevronsRight, Clock, Star, Users } from 'lucide-react';
import { Recipe } from '../lib/types';

interface RecipeCardProps {
  recipe: Recipe;
}

export default function RecipeCard({ recipe }: RecipeCardProps) {
  const totalTime = (Number(recipe?.prepTime) || 0) + (Number(recipe?.cookTime) || 0);

  const difficultyStars = () => {
    switch (recipe.difficulty) {
      case 'Easy':
        return <><Star className="w-5 h-5 text-yellow-400" /><Star className="w-5 h-5 text-gray-300" /><Star className="w-5 h-5 text-gray-300" /></>;
      case 'Medium':
        return <><Star className="w-5 h-5 text-yellow-400" /><Star className="w-5 h-5 text-yellow-400" /><Star className="w-5 h-5 text-gray-300" /></>;
      case 'Hard':
        return <><Star className="w-5 h-5 text-yellow-400" /><Star className="w-5 h-5 text-yellow-400" /><Star className="w-5 h-5 text-yellow-400" /></>;
      default:
        return null;
    }
  };

  return (
    <Link href={`/recipes/${recipe.id}`} className="group block bg-white rounded-2xl shadow-lg transition-all duration-300 ease-in-out hover:shadow-2xl hover:-translate-y-2">
      <div className="p-6">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <p className="text-sm font-semibold text-green-600 uppercase tracking-wide">{recipe.cuisineType}</p>
            <h2 className="text-2xl font-bold text-gray-900 mt-1 truncate group-hover:text-green-600 transition-colors duration-300">{recipe.title}</h2>
          </div>
          <div className="flex items-center ml-4 mt-1">
            {difficultyStars()}
          </div>
        </div>
        <p className="text-gray-600 mt-3 text-sm h-10 overflow-hidden">{recipe.description}</p>
        
        <div className="mt-6 flex items-center justify-between text-gray-500">
          <div className="flex items-center">
            <Clock className="w-5 h-5 mr-2 text-gray-400" />
            <span className="text-sm font-medium">{totalTime} min</span>
          </div>
          <div className="flex items-center">
            <Users className="w-5 h-5 mr-2 text-gray-400" />
            <span className="text-sm font-medium">{recipe.servings} Servings</span>
          </div>
        </div>

        <div className="mt-6 border-t border-gray-100 pt-4 flex items-center justify-end">
            <span className='text-sm font-semibold text-green-600 group-hover:underline'>View Recipe</span>
            <ChevronsRight className="w-5 h-5 ml-1 text-green-600 transform transition-transform duration-300 group-hover:translate-x-1" />
        </div>
      </div>
    </Link>
  );
}
