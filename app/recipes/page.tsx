'use client'

import { useState, useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { Plus, LogIn } from 'lucide-react';
import { getRecipes } from '../../lib/recipes';
import { Recipe, RecipeStatus, RecipeDifficulty } from '../../lib/types';
import { AgGridReact } from 'ag-grid-react';
import 'ag-grid-community/styles/ag-theme-quartz.css';
import { ColDef, RowClickedEvent, ModuleRegistry, AllCommunityModule } from 'ag-grid-community';
import { useAuth } from '@/app/context/AuthContext';
import SearchAndActions from '@/components/SearchAndActions';

ModuleRegistry.registerModules([AllCommunityModule]);

export default function RecipesPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    if (!authLoading && user) {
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
    } else if (!authLoading) {
      setLoading(false);
    }
  }, [user, authLoading]);

  const handleRowClick = (event: RowClickedEvent<Recipe>) => {
    if (event.data) {
      router.push(`/recipes/${event.data.id}`);
    }
  };

  const handleSearch = (term: string) => {
    setSearchTerm(term);
  };

  const filteredRecipes = useMemo(() => {
    return recipes.filter(recipe => {
      return searchTerm.trim() === '' ||
        recipe.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        recipe.description.toLowerCase().includes(searchTerm.toLowerCase())||
        recipe.cuisineType.toLowerCase().includes(searchTerm.toLowerCase())||
        recipe.difficulty.toLowerCase().includes(searchTerm.toLowerCase())||
        recipe.status.toLowerCase().includes(searchTerm.toLowerCase());
    });
  }, [recipes, searchTerm]);

  const difficultyOrder: RecipeDifficulty[] = ['Easy', 'Medium', 'Hard'];
  const statusOrder: RecipeStatus[] = ['draft', 'bot_validated', 'taste_tested', 'approved'];

  const [columnDefs] = useState<ColDef<Recipe>[]>([
    { headerName: 'Name', field: 'title', sortable: true, filter: true, flex: 2 },
    { headerName: 'Description', field: 'description', sortable: true, filter: true, flex: 3 },
    {
      headerName: 'Difficulty',
      field: 'difficulty',
      sortable: true,
      filter: true,
      flex: 1,
      comparator: (valueA: RecipeDifficulty, valueB: RecipeDifficulty) => {
        const aIndex = difficultyOrder.indexOf(valueA);
        const bIndex = difficultyOrder.indexOf(valueB);
        return aIndex - bIndex;
      }
    },
    {
      headerName: 'Status',
      field: 'status',
      sortable: true,
      filter: true,
      flex: 1,
      comparator: (valueA: RecipeStatus, valueB: RecipeStatus) => {
        const aIndex = statusOrder.indexOf(valueA);
        const bIndex = statusOrder.indexOf(valueB);
        return aIndex - bIndex;
      },
      cellClassRules: {
        'text-yellow-600 font-semibold': params => params.value === 'draft',
        'text-blue-600 font-semibold': params => params.value === 'bot_validated',
        'text-purple-600 font-semibold': params => params.value === 'taste_tested',
        'text-green-600 font-semibold': params => params.value === 'approved',
      }
    },
    { headerName: 'Cuisine', field: 'cuisineType', sortable: true, filter: true, flex: 1 }
  ]);


  if (loading || authLoading) {
    return <div className="flex justify-center items-center h-screen"><p>Loading...</p></div>;
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-lg text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Access Restricted</h2>
          <p className="text-gray-600 mb-6">You need to be logged in to manage your recipes. Please log in to continue.</p>
          <button
            onClick={() => router.push('/auth/login')}
            className="w-full flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-lg shadow-md transition-all duration-300 transform hover:scale-105"
          >
            <LogIn className="w-5 h-5" />
            <span>Go to Login</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-10">
          <h1 className="text-5xl font-extrabold text-gray-900">Your Recipes</h1>
        </div>

        <SearchAndActions onSearch={handleSearch} placeholder="Search recipes...">
          <button
            onClick={() => router.push('/recipes/new')}
            className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-4 rounded-lg shadow-md transition-all duration-300 transform hover:scale-105"
          >
            <Plus className="w-5 h-5" />
            <span>Create Recipe</span>
          </button>
        </SearchAndActions>

        {filteredRecipes.length > 0 ? (
          <div
            className="ag-theme-quartz rounded-lg overflow-hidden"
            style={{
              height: '100%',
              width: '100%',
              '--ag-header-background-color': '#166534',
              '--ag-header-foreground-color': 'white',
              '--ag-row-hover-color': '#f0fdf4',
              '--ag-font-family': 'inherit',
              '--ag-border-color': '#e5e7eb',
              '--ag-header-cell-hover-background-color': '#15803d',
            } as React.CSSProperties}
          >
            <AgGridReact<Recipe>
              rowData={filteredRecipes}
              columnDefs={columnDefs}
              onRowClicked={handleRowClick}
              domLayout='autoHeight'
              rowClass="cursor-pointer"
              defaultColDef={{
                resizable: true,
              }}
            />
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
