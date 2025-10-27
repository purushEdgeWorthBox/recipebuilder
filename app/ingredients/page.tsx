'use client'

import { useEffect, useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { ChevronUp, ChevronDown } from 'lucide-react';
import { getIngredients } from '../../lib/ingredients';
import IngredientSearchAndFilter from '../../components/IngredientSearchAndFilter';
import { Ingredient, IngredientStatus } from '../../lib/types';

type SortableKeys = 'status' | 'shelfLifeInHours';

const getStatusColor = (status: IngredientStatus) => {
  switch (status) {
    case 'draft':
      return 'bg-yellow-100 hover:bg-yellow-200';
    case 'quality_checked':
      return 'bg-blue-100 hover:bg-blue-200';
    case 'approved':
      return 'bg-green-100 hover:bg-green-200';
    case 'inactive':
      return 'bg-gray-100 hover:bg-gray-200';
    default:
      return 'hover:bg-gray-100';
  }
};

export default function IngredientsPage() {
  const router = useRouter();
  const [ingredients, setIngredients] = useState<Ingredient[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState<{ status: string; storageLocation: string; }>({ status: '', storageLocation: '' });
  const [sortConfig, setSortConfig] = useState<{ key: SortableKeys; direction: 'ascending' | 'descending' } | null>(null);

  useEffect(() => {
    const fetchIngredients = async () => {
      try {
        setLoading(true);
        const allIngredients = await getIngredients();
        setIngredients(allIngredients);
      } catch (error) {
        console.error('Error fetching ingredients:', error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchIngredients();
  }, []);

  const handleRowClick = (id: string) => {
    router.push(`/ingredients/${id}`);
  };

  const handleSearch = (term: string) => {
    setSearchTerm(term);
  };

  const handleFilterChange = (filterName: keyof typeof filters, value: string) => {
    setFilters(prev => ({ ...prev, [filterName]: value }));
  };

  const sortedAndFilteredIngredients = useMemo(() => {
    let filtered = ingredients.filter(ingredient => {
      const searchMatch = searchTerm.trim() === '' ||
        ingredient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (ingredient.description && ingredient.description.toLowerCase().includes(searchTerm.toLowerCase()));

      const statusMatch = !filters.status || ingredient.status === filters.status;
      const storageLocationMatch = !filters.storageLocation || ingredient.storageLocation === filters.storageLocation;

      return searchMatch && statusMatch && storageLocationMatch;
    });

    if (sortConfig !== null) {
      const statusOrder: IngredientStatus[] = ["draft", "quality_checked", "approved", "inactive"];
      filtered.sort((a, b) => {
        let aValue: any;
        let bValue: any;

        if (sortConfig.key === 'status') {
          aValue = statusOrder.indexOf(a.status);
          bValue = statusOrder.indexOf(b.status);
        } else { // shelfLifeInHours
          aValue = a[sortConfig.key];
          bValue = b[sortConfig.key];
        }

        if (aValue < bValue) {
          return sortConfig.direction === 'ascending' ? -1 : 1;
        }
        if (aValue > bValue) {
          return sortConfig.direction === 'ascending' ? 1 : -1;
        }
        return 0;
      });
    }

    return filtered;
  }, [ingredients, searchTerm, filters, sortConfig]);

  const requestSort = (key: SortableKeys) => {
    let direction: 'ascending' | 'descending' = 'ascending';
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
  };

  const getSortIcon = (key: SortableKeys) => {
    if (!sortConfig || sortConfig.key !== key) {
      return null;
    }
    if (sortConfig.direction === 'ascending') {
      return <ChevronUp className="w-4 h-4 inline-block ml-1" />;
    }
    return <ChevronDown className="w-4 h-4 inline-block ml-1" />;
  };

  const statuses = useMemo(() => Array.from(new Set(ingredients.map(i => i.status))), [ingredients]);
  const storageLocations = useMemo(() => Array.from(new Set(ingredients.map(i => i.storageLocation))), [ingredients]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-center items-center h-64">
            <p className="text-xl text-gray-500">Loading ingredients...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-12">
          <div>
            <h1 className="text-5xl font-extrabold text-gray-900 tracking-tight">Ingredients</h1>
            <p className="mt-2 text-xl text-gray-500">Manage your ingredients here.</p>
          </div>
        </div>

        <IngredientSearchAndFilter
          onSearch={handleSearch}
          onFilterChange={handleFilterChange}
          statuses={statuses}
          storageLocations={storageLocations}
          filters={filters}
        />

        {sortedAndFilteredIngredients.length > 0 ? (
          <div className="overflow-x-auto shadow-lg rounded-lg mt-8">
            <table className="min-w-full bg-white">
              <thead className="bg-green-800 text-white">
                <tr>
                  <th className="text-left py-3 px-4 uppercase font-semibold text-sm">Name</th>
                  <th onClick={() => requestSort('status')} className="cursor-pointer text-left py-3 px-4 uppercase font-semibold text-sm">
                    <div className="flex items-center">
                        Status
                        {getSortIcon('status')}
                    </div>
                  </th>
                  <th className="text-left py-3 px-4 uppercase font-semibold text-sm">Storage Location</th>
                  <th onClick={() => requestSort('shelfLifeInHours')} className="cursor-pointer text-left py-3 px-4 uppercase font-semibold text-sm">
                    <div className="flex items-center">
                        Shelf Life (hours)
                        {getSortIcon('shelfLifeInHours')}
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody className="text-gray-700">
                {sortedAndFilteredIngredients.map(ingredient => (
                  <tr 
                    key={ingredient.id} 
                    className={`border-b border-gray-200 cursor-pointer ${getStatusColor(ingredient.status)}`}
                    onClick={() => handleRowClick(ingredient.id)}
                  >
                    <td className="py-3 px-4 font-semibold">{ingredient.name}</td>
                    <td className="py-3 px-4">{ingredient.status}</td>
                    <td className="py-3 px-4">{ingredient.storageLocation}</td>
                    <td className="py-3 px-4">{ingredient.shelfLifeInHours}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-16">
            <h3 className="text-2xl font-semibold text-gray-800">No Ingredients Found</h3>
            <p className="mt-2 text-gray-500">Try adjusting your search or filters.</p>
          </div>
        )}
      </div>
    </div>
  );
}