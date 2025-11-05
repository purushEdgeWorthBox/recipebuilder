'use client'

import { useEffect, useState, useMemo, useCallback, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { getIngredients } from '../../lib/ingredients';
import { Ingredient, IngredientStatus, NutritionalInfo } from '../../lib/types';
import { AgGridReact } from 'ag-grid-react';
import 'ag-grid-community/styles/ag-theme-quartz.css';
import { ColDef, RowClickedEvent, ModuleRegistry, AllCommunityModule } from 'ag-grid-community';
import { useAuth } from '@/contexts/AuthContext';
import { Download, LogIn, Upload, X, Plus } from 'lucide-react';
import * as XLSX from 'xlsx';
import { Button } from '@headlessui/react';
import { useToastUI } from '@/components/ui/toast';
import SearchAndActions from '@/components/SearchAndActions';
import { generateIngredientsExcel } from '../../lib/utils/excelUtils';
import { getNutritionInfo } from '@/lib/hooks/useNutritionCalculator';
import { checkIfIngredientExists, uploadIngredientsToFirebase } from '@/lib/utils/firebaseHelperFunctions';

ModuleRegistry.registerModules([AllCommunityModule]);

export default function IngredientsPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const [ingredients, setIngredients] = useState<Ingredient[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const toast = useToastUI();
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
        setIsUploadModalOpen(false);
        setSelectedFile(null);
      }
    };
    if (isUploadModalOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isUploadModalOpen]);


  const handleDownloadTemplate = async () => {
    try {
      const wb = XLSX.utils.book_new();
      const headers = [
        'name', 'description', 'status', 'storageLocation',
        'shelfLifeInHours', 'foodCategory', 'unit', 'pricePerUnit'
      ];
      const ws = XLSX.utils.json_to_sheet([{}], { header: headers });
      XLSX.utils.book_append_sheet(wb, ws, 'Ingredients');
      XLSX.writeFile(wb, 'ingredients-template.xlsx');
      // Generate the Excel file
      const buffer = await generateIngredientsExcel();

      // Convert Buffer to Blob
      const blob = new Blob([buffer], {
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
      });

      // Create a download link
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'ingredients-template.xlsx';
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      a.remove();

      toast.success('Template downloaded successfully!');
    } catch (error) {
      console.error('Error downloading template:', error);
      toast.error('Failed to download template');
    }
  };

  const handleUpload = async () => {
    setIsClicked(true);

    if (!selectedFile) {
      toast.error('Please select a file to upload');
      return;
    }

    try {
      setIsUploadModalOpen(false);
      toast.success('Processing ingredients...');

      // Step 1: Read Excel file
      const data = await selectedFile.arrayBuffer();
      const workbook = XLSX.read(data);
      const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
      const jsonData = XLSX.utils.sheet_to_json<ExcelIngredientRow>(firstSheet);

      const BATCH_SIZE = 5;
      const combinedIngredients: any[] = [];
      const errors: { name: string; error: string }[] = [];

      // Step 2: Process batches
      for (let i = 0; i < jsonData.length; i += BATCH_SIZE) {
        const batch = jsonData.slice(i, i + BATCH_SIZE);

        const batchResults = await Promise.allSettled(
          batch.map(async (rowData) => {
            const { quantity = 1, unit = 'g' } = rowData;
            const name = rowData['Name*']?.toString().trim();

            if (!name) throw new Error('Missing Name field');

            const nutritionalInfo = await getNutritionInfo({
              ingredientName: name,
              amount: Number(quantity) || 0,
              unit: unit.toString().toLowerCase().trim(),
            }) as NutritionalInfo;

            return { ...rowData, nutritionalInfo };
          })
        );

        batchResults.forEach((result, index) => {
          const originalIndex = i + index;
          const rowData = jsonData[originalIndex];
          const ingredientName = rowData['Name*'] || `Row ${originalIndex + 2}`;

          if (result.status === 'fulfilled') {
            combinedIngredients.push(result.value);
          } else {
            const error = result.reason instanceof Error ? result.reason.message : String(result.reason);
            errors.push({ name: ingredientName, error });
          }
        });

        toast.success(`Processing... ${Math.min(i + BATCH_SIZE, jsonData.length)} / ${jsonData.length}`);
      }

      // Step 4: Format and check for duplicates
      const formattedIngredients = [];

      for (const item of combinedIngredients) {
        const name = item['Name*']?.trim() || '';
        if (!name) continue;

        const exists = await checkIfIngredientExists(name);
        if (exists) {
          toast.warning(`⚠️ Ingredient "${name}" already exists — skipped.`);
          continue;
        }

        formattedIngredients.push({
          name,
          description: item['Description'] || '',
          type: item['Type*'] || '',
          category: item['Category*'] || '',
          storageLocation: item['Storage Location*'] || '',
          costPerUnit: item['cost per unit'] || 0,
          minUsage: item['Min Usage'] || 0,
          maxUsage: item['Max Usage'] || 0,
          subcategory: item['Subcategory'] || '',
          itemType: item['Item Type'] || '',
          flavor: item['Flavor'] || '',
          color: item['Color'] || '',
          aroma: item['Aroma'] || '',
          allergen: item['allergen'] || '',
          preservationMethod: item['Preservation Method'] || '',
          hasPreservatives: item['Preservatives (Yes/No)'] || false,
          shelfLife: item['Shelf Life (days)'] || 0,
          storageTemperature: item['Storage Temperature'] || '',
          storageInstructions: item['Storage Instructions'] || '',
          hazardClassification: item['hazard_classification'] || '',
          phLevel: item['pH Level'] || '',
          unit: item['unit'] || 'g',
          nutritionalInfo: item.nutritionalInfo || {},
          createdAt: new Date(),
          updatedAt: new Date(),
          status: 'draft',
          isActive: true,
        });
      }

      if (formattedIngredients.length > 0) {
        toast.success(`Uploading ${formattedIngredients.length} ingredients to Firebase...`);
        await uploadIngredientsToFirebase(formattedIngredients);
        toast.success('Ingredients uploaded successfully!');
      }

      if (errors.length > 0) {
        toast.warning(`${errors.length} ingredients failed. Check console.`);
        console.warn('Errors:', errors);
      }

      // ✅ Refresh UI with new data
      const updatedIngredients = await getIngredients();
      setIngredients(updatedIngredients);

      // ✅ Close modal and reset state
      setSelectedFile(null);
      setIsUploadModalOpen(false);

    } catch (error) {
      console.error('Upload error:', error);
      toast.error(`Failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      setIsClicked(false);
    }
  };

  // Add these type definitions at the top of your file
  type ExcelIngredientRow = {
    'Name*'?: string;
    quantity?: number | string;
    unit?: string;
    [key: string]: any;
  };

  type ProcessedIngredient = {
    name: string;
    quantity: number;
    unit: string;
    nutritionalInfo: NutritionalInfo;
  };


  const handleRowClick = (event: RowClickedEvent<Ingredient>) => {
    if (event.data) {
      router.push(`/ingredients/${event.data.id}`);
    }
  };

  const handleSearch = (term: string) => {
    setSearchTerm(term);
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
      return searchTerm.trim() === '' ||
        ingredient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (ingredient.description && ingredient.description.toLowerCase().includes(searchTerm.toLowerCase())) ||
        ingredient.status.toLowerCase().includes(searchTerm.toLowerCase()) ||
        ingredient.storageLocation.toLowerCase().includes(searchTerm.toLowerCase());
    });
  }, [ingredients, searchTerm]);

  const statuses = useMemo(() => Array.from(new Set(ingredients.map(i => i.status))), [ingredients]);
  const storageLocations = useMemo(() =>
    Array.from(new Set(ingredients.map(i => i.storage_location))),
    [ingredients]
  );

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
    { headerName: 'Cost per Unit', field: 'cost_per_unit', sortable: true, filter: true, flex: 1 },
    { headerName: 'Unit', field: 'unit', sortable: true, filter: true, flex: 1 },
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
          console.log(allIngredients);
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
        </div>

        <SearchAndActions onSearch={handleSearch} placeholder="Search ingredients...">
          <button
            onClick={() => router.push('/ingredients/new')}
            className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-4 rounded-lg shadow-md transition-all duration-300 transform hover:scale-105"
          >
            <Plus className="w-5 h-5" />
            <span>Create Ingredient</span>
          </button>
          <button
            onClick={() => setIsUploadModalOpen(true)}
            className="flex items-center gap-2 bg-white hover:bg-gray-100 text-gray-800 font-bold py-3 px-4 rounded-lg shadow-md transition-all duration-300 transform hover:scale-105 border border-gray-300"
          >
            <Upload className="w-5 h-5" />
            <span>Import</span>
          </button>
        </SearchAndActions>

        {filteredIngredients.length > 0 ? (
          <div
            className="ag-theme-quartz rounded-lg overflow-hidden mt-8 h-fit w-full"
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
            <AgGridReact
              rowData={ingredients}
              columnDefs={columnDefs}
              onRowClicked={handleRowClick}
              suppressHorizontalScroll={false}
              domLayout="normal" 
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
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50">
          <div ref={modalRef} className="bg-white rounded-2xl p-8 w-full max-w-2xl">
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
                    onClick={handleUpload}
                    disabled={!selectedFile || isClicked}
                    className={`px-4 py-2 rounded-md text-white flex items-center gap-2 ${selectedFile && !isClicked
                      ? 'bg-green-600 hover:bg-green-700'
                      : 'bg-green-300 cursor-not-allowed'
                      }`}
                  >
                    {isClicked ? (
                      <>
                        <span className="animate-spin">
                          <Upload className="w-5 h-5" />
                        </span>
                        <span>Processing...</span>
                      </>
                    ) : (
                      <>
                        <Upload className="w-5 h-5" />
                        <span>Upload & Process</span>
                      </>
                    )}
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
