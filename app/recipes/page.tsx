'use client'

import { useState, useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { Search, ListFilter, ChefHat, Salad, ChevronUp, ChevronDown } from 'lucide-react';
import { getRecipes } from '../../lib/recipes';
import { Recipe, RecipeStatus, RecipeDifficulty } from '../../lib/types';
import CustomSelect from '../../components/CustomSelect';

type SortableKeys = 'difficulty' | 'status';

const getStatusColor = (status: RecipeStatus) => {
  switch (status) {
    case 'draft':
      return 'bg-yellow-100 hover:bg-yellow-200';
    case 'bot validated':
      return 'bg-blue-100 hover:bg-blue-200';
    case 'taste tested':
      return 'bg-purple-100 hover:bg-purple-200';
    case 'approved':
      return 'bg-green-100 hover:bg-green-200';
    default:
      return 'hover:bg-gray-100';
  }
};

export default function RecipesPage() {
  const router = useRouter();
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState<{ difficulty: RecipeDifficulty | 'all', status: RecipeStatus | 'all', cuisineType: string }>({ difficulty: 'all', status: 'all', cuisineType: 'all' });
  const [sortConfig, setSortConfig] = useState<{ key: SortableKeys; direction: 'ascending' | 'descending' } | null>(null);

  useEffect(() => {
    const fetchRecipes = async () => {
      try {
        const fetchedRecipes = await getRecipes();
        setRecipes(fetchedRecipes);
      } catch (error) {
        console.error("Failed to fetch recipes:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchRecipes();
  }, []);

  const handleRowClick = (id: string) => {
    router.push(`/recipes/${id}`);
  };

  const handleSearch = (term: string) => {
    setSearchTerm(term);
  };

  const handleFilterChange = (filterName: keyof typeof filters, value: string) => {
    setFilters(prev => ({ ...prev, [filterName]: value }));
  };

  const sortedAndFilteredRecipes = useMemo(() => {
    let filtered = recipes.filter(recipe => {
      const searchMatch = searchTerm.trim() === '' ||
        recipe.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        recipe.description.toLowerCase().includes(searchTerm.toLowerCase());

      const difficultyMatch = filters.difficulty === 'all' || recipe.difficulty === filters.difficulty;
      const statusMatch = filters.status === 'all' || recipe.status === filters.status;
      const cuisineMatch = filters.cuisineType === 'all' || recipe.cuisineType === filters.cuisineType;

      return searchMatch && difficultyMatch && statusMatch && cuisineMatch;
    });

    if (sortConfig !== null) {
      const difficultyOrder: RecipeDifficulty[] = ['Easy', 'Medium', 'Hard'];
      const statusOrder: RecipeStatus[] = ['draft', 'bot validated', 'taste tested', 'approved'];

      filtered.sort((a, b) => {
        let aValue: any;
        let bValue: any;

        if (sortConfig.key === 'difficulty') {
          aValue = difficultyOrder.indexOf(a.difficulty);
          bValue = difficultyOrder.indexOf(b.difficulty);
        } else if (sortConfig.key === 'status') {
          aValue = statusOrder.indexOf(a.status);
          bValue = statusOrder.indexOf(b.status);
        } else {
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
  }, [recipes, searchTerm, filters, sortConfig]);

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

  const difficulties: RecipeDifficulty[] = ['Easy', 'Medium', 'Hard'];
  const statuses: RecipeStatus[] = ['draft', 'bot validated', 'taste tested', 'approved'];
  const cuisines = useMemo(() => Array.from(new Set(recipes.map(r => r.cuisineType))), [recipes]);

  if (loading) {
    return <div className="flex justify-center items-center h-screen"><p>Loading recipes...</p></div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-10">
          <h1 className="text-5xl font-extrabold text-gray-900">Your Recipes</h1>
        </div>

        <div className="mb-12">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="md:col-span-1">
                    <div className="relative">
                    <input
                        type="text"
                        placeholder="Search recipes..."
                        onChange={(e) => handleSearch(e.target.value)}
                        className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-full text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 transition-shadow duration-300 shadow-sm hover:shadow-md"
                    />
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    </div>
                </div>
                <div className="md:col-span-3 flex items-center justify-end space-x-4">
                    <div className="relative">
                        <CustomSelect
                            options={[{ value: 'all', label: 'All Difficulties' }, ...difficulties.map(d => ({ value: d, label: d }))]} 
                            value={filters.difficulty} 
                            onChange={(value) => handleFilterChange('difficulty', value)}
                            placeholder="Select Difficulty"
                        />
                        <ChefHat className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    </div>

                    <div className="relative">
                         <CustomSelect
                            options={[{ value: 'all', label: 'All Statuses' }, ...statuses.map(s => ({ value: s, label: s }))]} 
                            value={filters.status} 
                            onChange={(value) => handleFilterChange('status', value)}
                            placeholder="Select Status"
                        />
                        <ListFilter className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    </div>

                    <div className="relative">
                        <CustomSelect
                            options={[{ value: 'all', label: 'All Cuisines' }, ...cuisines.map(c => ({ value: c, label: c }))]} 
                            value={filters.cuisineType} 
                            onChange={(value) => handleFilterChange('cuisineType', value)}
                            placeholder="Select Cuisine"
                        />
                        <Salad className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    </div>
                </div>
            </div>
        </div>

        {sortedAndFilteredRecipes.length > 0 ? (
          <div className="overflow-x-auto shadow-lg rounded-lg">
            <table className="min-w-full bg-white">
              <thead className="bg-green-800 text-white">
                <tr>
                  <th className="text-left py-3 px-4 uppercase font-semibold text-sm">Name</th>
                  <th className="text-left py-3 px-4 uppercase font-semibold text-sm">Description</th>
                  <th onClick={() => requestSort('difficulty')} className="cursor-pointer text-left py-3 px-4 uppercase font-semibold text-sm">
                    <div className="flex items-center">
                        Difficulty
                        {getSortIcon('difficulty')}
                    </div>
                  </th>
                  <th onClick={() => requestSort('status')} className="cursor-pointer text-left py-3 px-4 uppercase font-semibold text-sm">
                    <div className="flex items-center">
                        Status
                        {getSortIcon('status')}
                    </div>
                  </th>
                  <th className="text-left py-3 px-4 uppercase font-semibold text-sm">Cuisine</th>
                </tr>
              </thead>
              <tbody className="text-gray-700">
                {sortedAndFilteredRecipes.map(recipe => (
                  <tr 
                    key={recipe.id} 
                    className={`border-b border-gray-200 cursor-pointer ${getStatusColor(recipe.status)}`}
                    onClick={() => handleRowClick(recipe.id)}
                  >
                    <td className="py-3 px-4 font-semibold">{recipe.title}</td>
                    <td className="py-3 px-4">{recipe.description}</td>
                    <td className="py-3 px-4">{recipe.difficulty}</td>
                    <td className="py-3 px-4">{recipe.status}</td>
                    <td className="py-3 px-4">{recipe.cuisineType}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-lg text-gray-500">No recipes found. Try adjusting your filters.</p>
          </div>
        )}
      </div>
    </div>
  );
}
