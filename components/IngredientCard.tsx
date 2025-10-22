
import Link from 'next/link';
import { Ingredient } from '../lib/types';
import { Droplet, Thermometer, Clock, Warehouse } from 'lucide-react';
import { JSX } from 'react';

interface IngredientCardProps {
  ingredient: Ingredient;
}

const statusBorderColors: { [key in Ingredient['status']]: string } = {
  draft: 'border-yellow-500',
  quality_checked: 'border-blue-500',
  approved: 'border-green-500',
  inactive: 'border-gray-500',
};

const statusBadgeColors: { [key in Ingredient['status']]: string } = {
    draft: 'bg-yellow-100 text-yellow-800',
    quality_checked: 'bg-blue-100 text-blue-800',
    approved: 'bg-green-100 text-green-800',
    inactive: 'bg-gray-100 text-gray-800',
};

const InfoItem = ({ icon, label, value }: { icon: JSX.Element, label: string, value: string | number }) => (
    <div className="flex items-center space-x-2">
        <div className="text-gray-400">{icon}</div>
        <div>
            <p className="text-xs text-gray-500">{label}</p>
            <p className="font-semibold capitalize text-gray-800">{value}</p>
        </div>
    </div>
);

export default function IngredientCard({ ingredient }: IngredientCardProps) {

  return (
    <Link href={`/ingredients/${ingredient.id}`}>
      <div className={`group block bg-white rounded-lg shadow-md transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-1.5 border-t-4 ${statusBorderColors[ingredient.status]}`}>
        <div className="p-5">
          <div className="flex justify-between items-start mb-3">
            <h3 className="text-lg font-bold text-gray-800 group-hover:text-green-600 transition-colors duration-300">{ingredient.name}</h3>
            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusBadgeColors[ingredient.status]}`}>
                {ingredient.status.replace('_', ' ')}
            </span>
          </div>
          
          <div className="relative mb-5 h-10">
            <p className="text-gray-600 text-sm overflow-hidden pr-4 h-full">{ingredient.description}</p>
            {ingredient.tags && ingredient.tags.length > 0 && (
                <div className="absolute bottom-0 right-0 flex flex-wrap gap-1 justify-end">
                    {ingredient.tags.slice(0, 2).map(tag => (
                        <span key={tag} className="px-2 py-0.5 bg-green-100 text-green-800 rounded-full text-xs font-medium">
                            {tag}
                        </span>
                    ))}
                </div>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <InfoItem icon={<Clock size={20} />} label="Shelf Life" value={`${ingredient.shelfLifeInHours}h`} />
            <InfoItem icon={<Warehouse size={20} />} label="Stored In" value={ingredient.storageLocation} />
            <InfoItem icon={<Droplet size={20} />} label="Concentration" value={ingredient.concentration} />
            {ingredient.storageTemperature && 
              <InfoItem icon={<Thermometer size={20} />} label="Temp" value={`${ingredient.storageTemperature}°C`} />
            }
          </div>
        </div>
      </div>
    </Link>
  );
}
