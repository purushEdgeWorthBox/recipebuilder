'use client'

import { useEffect, useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { getIngredients } from '../../lib/ingredients';
import IngredientSearchAndFilter from '../../components/IngredientSearchAndFilter';
import { Ingredient, IngredientStatus } from '../../lib/types';
import { AgGridReact } from 'ag-grid-react';
import 'ag-grid-community/styles/ag-theme-quartz.css';
import { ColDef, RowClickedEvent, ModuleRegistry, AllCommunityModule } from 'ag-grid-community';
import { useAuth } from '@/app/context/AuthContext';
import { LogIn } from 'lucide-react';

ModuleRegistry.registerModules([AllCommunityModule]);

export default function IngredientsPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const [ingredients, setIngredients] = useState<Ingredient[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState<{ status: string; storageLocation: string; }>({ status: '', storageLocation: '' });

  useEffect(() => {
    if (!authLoading && user) {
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
    } else if (!authLoading) {
      setLoading(false);
    }
  }, [user, authLoading]);

  const handleRowClick = (event: RowClickedEvent<Ingredient>) => {
    if (event.data) {
      router.push(`/ingredients/${event.data.id}`);
    }
  };

  const handleSearch = (term: string) => {
    setSearchTerm(term);
  };

  const handleFilterChange = (filterName: keyof typeof filters, value: string) => {
    setFilters(prev => ({ ...prev, [filterName]: value }));
  };

  const filteredIngredients = useMemo(() => {
    return ingredients.filter(ingredient => {
      const searchMatch = searchTerm.trim() === '' ||
        ingredient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (ingredient.description && ingredient.description.toLowerCase().includes(searchTerm.toLowerCase()));

      const statusMatch = !filters.status || ingredient.status === filters.status;
      const storageLocationMatch = !filters.storageLocation || ingredient.storageLocation === filters.storageLocation;

      return searchMatch && statusMatch && storageLocationMatch;
    });
  }, [ingredients, searchTerm, filters]);

  const statuses = useMemo(() => Array.from(new Set(ingredients.map(i => i.status))), [ingredients]);
  const storageLocations = useMemo(() => Array.from(new Set(ingredients.map(i => i.storageLocation))), [ingredients]);

  const statusOrder: IngredientStatus[] = ["draft", "quality_checked", "approved", "inactive"];

  const [columnDefs] = useState<ColDef<Ingredient>[]>([
    { headerName: 'Name', field: 'name', sortable: true, filter: true, flex: 2 },
    {
      headerName: 'Status',
      field: 'status',
      sortable: true,
      filter: true,
      flex: 1,
      comparator: (valueA: IngredientStatus, valueB: IngredientStatus) => {
        const aIndex = statusOrder.indexOf(valueA);
        const bIndex = statusOrder.indexOf(valueB);
        return aIndex - bIndex;
      },
      cellClassRules: {
        'text-yellow-600 font-semibold': params => params.value === 'draft',
        'text-blue-600 font-semibold': params => params.value === 'quality_checked',
        'text-green-600 font-semibold': params => params.value === 'approved',
        'text-gray-600 font-semibold': params => params.value === 'inactive',
      }
    },
    { headerName: 'Storage Location', field: 'storageLocation', sortable: true, filter: true, flex: 1 },
    { headerName: 'Shelf Life (hours)', field: 'shelfLifeInHours', sortable: true, filter: true, flex: 1 },
  ]);

  if (loading || authLoading) {
    return (
      <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-center items-center h-64">
            <p className="text-xl text-gray-500">Loading...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
     <div className="min-h-screen flex items-center justify-center bg-gray-50">
             <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-lg text-center">
               <h2 className="text-2xl font-bold text-gray-900 mb-4">Access Restricted</h2>
               <p className="text-gray-600 mb-6">You need to be logged in to manage your ingredients. Please log in to continue.</p>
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

        {filteredIngredients.length > 0 ? (
          <div 
            className="ag-theme-quartz shadow-lg rounded-lg overflow-hidden mt-8"
            style={{
              height: 600, 
              width: '100%',
              '--ag-header-background-color': '#166534',
              '--ag-header-foreground-color': 'white',
              '--ag-row-hover-color': '#f0fdf4',
              '--ag-font-family': 'inherit',
              '--ag-border-color': '#e5e7eb',
              '--ag-header-cell-hover-background-color': '#15803d',
            } as React.CSSProperties}
          >
            <AgGridReact<Ingredient>
                rowData={filteredIngredients}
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
          <div className="text-center py-16">
            <h3 className="text-2xl font-semibold text-gray-800">No Ingredients Found</h3>
            <p className="mt-2 text-gray-500">Try adjusting your search or filters.</p>
          </div>
        )}
      </div>
    </div>
  );
}