'use client'

import React from 'react';
import Link from 'next/link';
import { Recipe, RecipeStatus } from '../lib/types';
import { Clock, Users, ChefHat, Trash2 } from 'lucide-react';

interface RecipeCardProps {
  recipe: Recipe;
  onDelete: (id: string) => void;
}

const statusBorderColors: { [key in RecipeStatus]: string } = {
  draft: 'border-yellow-400',
  'bot validated': 'border-blue-400',
  'taste tested': 'border-purple-400',
  approved: 'border-green-400',
};

const statusBadgeColors: { [key in RecipeStatus]: string } = {
    draft: 'bg-yellow-100 text-yellow-800',
    'bot validated': 'bg-blue-100 text-blue-800',
    'taste tested': 'bg-purple-100 text-purple-800',
    approved: 'bg-green-100 text-green-800',
};

const InfoItem = ({ icon, label, value }: { icon: React.ReactElement, label: string, value: string | number }) => (
    <div className="flex items-center space-x-2">
        <div className="text-gray-400">{icon}</div>
        <div>
            <p className="text-xs text-gray-500">{label}</p>
            <p className="font-semibold capitalize text-gray-800">{value}</p>
        </div>
    </div>
);

export default function RecipeCard({ recipe, onDelete }: RecipeCardProps) {
  const handleDelete = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onDelete(recipe.id);
  };

  return (
    <div className={`group flex flex-col h-full bg-white rounded-lg shadow-md overflow-hidden transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-1.5 border-t-4 ${statusBorderColors[recipe.status]}`}>
      <Link href={`/recipes/${recipe.id}`} className="block h-full">
        <div className="p-6 flex flex-col flex-grow">
          <div className="flex justify-between items-start mb-3">
            <h3 className="text-xl font-bold text-gray-800 group-hover:text-green-600 transition-colors duration-300 mr-4 leading-tight">{recipe.title}</h3>
            <span className={`flex-shrink-0 px-3 py-1 rounded-full text-xs font-semibold capitalize ${statusBadgeColors[recipe.status]}`}>
              {recipe.status.replace('_', ' ')}
            </span>
          </div>
          
          <p className="text-gray-600 text-sm mb-5 line-clamp-3">{recipe.description}</p>

          <div className="flex-grow" />

          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-100">
            <InfoItem icon={<Clock size={16} />} label="Prep Time" value={`${recipe.prepTime} min`} />
            <InfoItem icon={<Clock size={16} />} label="Cook Time" value={`${recipe.cookTime} min`} />
            <InfoItem icon={<Users size={16} />} label="Servings" value={recipe.servings} />
            <InfoItem icon={<ChefHat size={16} />} label="Difficulty" value={recipe.difficulty} />
          </div>
        </div>
      </Link>
      <button onClick={handleDelete} className="absolute top-2 right-2 p-1.5 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-red-600">
        <Trash2 size={16} />
      </button>
    </div>
  );
}
