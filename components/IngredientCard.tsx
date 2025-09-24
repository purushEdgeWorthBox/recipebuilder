import Link from 'next/link';
import { Ingredient } from '../lib/types';

interface IngredientCardProps {
  ingredient: Ingredient;
}

export default function IngredientCard({ ingredient }: IngredientCardProps) {
  return (
    <Link href={`/ingredients/${ingredient.id}`} className="group block bg-white rounded-2xl shadow-lg transition-all duration-300 ease-in-out hover:shadow-2xl hover:-translate-y-2">
      <div className="p-6">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <p className="text-sm font-semibold text-blue-600 uppercase tracking-wide">{ingredient.storageLocation}</p>
            <h2 className="text-2xl font-bold text-gray-900 mt-1 truncate group-hover:text-blue-600 transition-colors duration-300">{ingredient.name}</h2>
          </div>
          <div className="flex items-center ml-4 mt-1">
            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${{
              draft: 'bg-yellow-100 text-yellow-800',
              quality_checked: 'bg-blue-100 text-blue-800',
              approved: 'bg-green-100 text-green-800',
              inactive: 'bg-gray-100 text-gray-800',
            }[ingredient.status]}`}>
              {ingredient.status}
            </span>
          </div>
        </div>
        <p className="text-gray-600 mt-3 text-sm h-10 overflow-hidden">{ingredient.description}</p>
        
        <div className="mt-6 flex items-center justify-between text-gray-500">
          <div className="flex items-center">
            <span className="text-sm font-medium">Unit: {ingredient.unit}</span>
          </div>
        </div>

        <div className="mt-6 border-t border-gray-100 pt-4 flex items-center justify-end">
            <span className='text-sm font-semibold text-blue-600 group-hover:underline'>View Ingredient</span>
        </div>
      </div>
    </Link>
  );
}
