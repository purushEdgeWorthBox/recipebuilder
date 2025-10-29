'use client'

import { useEffect, useState, useMemo, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { getIngredients } from '../../lib/ingredients';
import IngredientSearchAndFilter from '../../components/IngredientSearchAndFilter';
import { Ingredient, IngredientStatus } from '../../lib/types';
import { AgGridReact } from 'ag-grid-react';
import 'ag-grid-community/styles/ag-theme-quartz.css';
import { ColDef, RowClickedEvent, ModuleRegistry, AllCommunityModule } from 'ag-grid-community';
import { useAuth } from '@/app/context/AuthContext';
import { Download, LogIn, Upload, X } from 'lucide-react';
import * as XLSX from 'xlsx';
import { Button } from '@headlessui/react';
import { useToastUI } from '@/components/ui/toast';

ModuleRegistry.registerModules([AllCommunityModule]);

export default function IngredientsPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const [ingredients, setIngredients] = useState<Ingredient[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState<{ status: string; storageLocation: string; }>({ status: '', storageLocation: '' });
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const toast = useToastUI();

  const handleDownloadTemplate = async () => {
    try {
      // Create a new workbook
      const wb = XLSX.utils.book_new();

      // Define the headers for the Excel file
      const headers = [
        'name', 'description', 'status', 'storageLocation',
        'shelfLifeInHours', 'foodCategory', 'unit', 'pricePerUnit'
      ];

      // Create a worksheet with headers
      const ws = XLSX.utils.json_to_sheet([{}], { header: headers });

      // Add the worksheet to the workbook
      XLSX.utils.book_append_sheet(wb, ws, 'Ingredients');

      // Generate Excel file
      XLSX.writeFile(wb, 'ingredients-template.xlsx');
    } catch (error) {
      console.error('Error generating template:', error);
      toast.error('Failed to generate template. Please try again.');
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) return;

    try {
      const data = await selectedFile.arrayBuffer();
      const workbook = XLSX.read(data);
      const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
      const jsonData = XLSX.utils.sheet_to_json<Partial<Ingredient>>(firstSheet);

      // Log the parsed data
      console.log('Parsed ingredients from Excel:', jsonData);

      // Here you would typically save the processed ingredients to your database
      // await saveIngredients(jsonData);

      // Show success message
      toast.success('Ingredients uploaded successfully!');

      // Refresh ingredients list
      const updatedIngredients = await getIngredients();
      setIngredients(updatedIngredients);

    } catch (error) {
      console.error('Error processing Excel file:', error);
      toast.error('Failed to process Excel file. Please check the file format and try again.');
    } finally {
      // Close modal and reset state
      setSelectedFile(null);
      setIsUploadModalOpen(false);
    }
  };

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

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      setSelectedFile(e.dataTransfer.files[0]);
    }
  }, []);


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
          <div className="flex space-x-4">
            <button
              onClick={() => setIsUploadModalOpen(true)}
              className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg shadow-md transition-all duration-300 transform hover:scale-105"
            >
              <Upload className="w-5 h-5" />
              <span>Import</span>
            </button>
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
            className="ag-theme-quartz rounded-lg overflow-hidden mt-8"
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
      {isUploadModalOpen ? (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-8 w-full max-w-2xl">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Import Ingredients</h2>
              <button
                onClick={() => {
                  setIsUploadModalOpen(false);
                  setSelectedFile(null);
                }}
                className="text-gray-500 hover:text-gray-700"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6">
              <div
                className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${isDragging ? 'border-green-500 bg-green-50' : 'border-gray-300 hover:border-green-400'
                  }`}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => document.getElementById('file-upload')?.click()}
              >
                <div className="flex flex-col items-center justify-center space-y-2">
                  <Upload className={`w-10 h-10 ${isDragging ? 'text-green-500' : 'text-gray-400'}`} />
                  {selectedFile ? (
                    <>
                      <p className="font-medium">{selectedFile.name}</p>
                      <p className="text-sm text-gray-500">{(selectedFile.size / 1024).toFixed(2)} KB</p>
                    </>
                  ) : (
                    <>
                      <p className="font-medium">Drag and drop your Excel or CSV file here</p>
                      <p className="text-sm text-gray-500">or click to browse files</p>
                      <p className="text-xs text-gray-400 mt-2">Supports .xlsx and .csv files up to 10MB</p>
                    </>
                  )}
                </div>
                <input
                  id="file-upload"
                  type="file"
                  accept=".csv, .xlsx, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel"
                  className="hidden"
                  onChange={handleFileChange}
                />
              </div>

              <div className="mt-6 flex justify-between space-x-3">
                <div className='flex space-x-2'>
                  <Button className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                    onClick={handleDownloadTemplate}
                  >
                    <div className="flex items-center gap-2"><Download className="w-5 h-5" /> <span>Download Template</span></div>
                  </Button>
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => {
                      setIsUploadModalOpen(false);
                      setSelectedFile(null);
                    }}
                    className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleUpload}
                    disabled={!selectedFile}
                    className={`px-4 py-2 rounded-md text-white ${selectedFile
                      ? 'bg-green-600 hover:bg-green-700'
                      : 'bg-green-300 cursor-not-allowed'
                      }`}
                  >
                    Upload & Process
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}