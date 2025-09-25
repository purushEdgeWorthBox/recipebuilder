
import Link from 'next/link';
import { Recipe } from '../lib/types';
import { Clock, Users } from 'lucide-react';

interface RecipeCardProps {
  recipe: Recipe;
}

const difficultyColors: { [key in Recipe['difficulty']]: string } = {
  Easy: 'bg-green-100 text-green-800',
  Medium: 'bg-yellow-100 text-yellow-800',
  Hard: 'bg-red-100 text-red-800',
};

export default function RecipeCard({ recipe }: RecipeCardProps) {

  return (
    <Link href={`/recipes/${recipe.id}`}>
        <div className="group block bg-white rounded-xl shadow-lg transition-all duration-300 ease-in-out hover:shadow-2xl hover:-translate-y-2 overflow-hidden border border-gray-200/80">
            <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                    <div>
                        <h3 className="text-xl font-bold text-gray-800 group-hover:text-green-700 transition-colors duration-300">{recipe.title}</h3>
                        <p className="text-sm text-gray-500 mt-1">{recipe.cuisineType}</p>
                    </div>
                    <span className={`px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase ${difficultyColors[recipe.difficulty]}`}>
                        {recipe.difficulty}
                    </span>
                </div>

                <p className="text-gray-600 text-sm mb-6 h-12 overflow-hidden">{recipe.description}</p>

                <div className="flex justify-between items-center text-sm text-gray-700">
                    <div className="flex items-center gap-4">
                        <span className="flex items-center"><Clock size={16} className="mr-2 text-gray-500"/> {recipe.prepTime + recipe.cookTime} min</span>
                        <span className="flex items-center"><Users size={16} className="mr-2 text-gray-500"/> {recipe.servings} servings</span>
                    </div>
                </div>
            </div>

            {recipe.tags && recipe.tags.length > 0 && (
                <div className="px-6 py-4 bg-gray-50 border-t border-gray-100">
                    <div className="flex flex-wrap gap-2">
                        {recipe.tags.map(tag => (
                            <span key={tag} className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>
            )}
        </div>
    </Link>
  );
}
