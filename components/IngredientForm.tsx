'use client'

import { useState, useEffect, ChangeEvent, FormEvent } from 'react';
import { Ingredient, Concentration, StorageLocation, IngredientStatus, FoodCategory, DietaryClassification, Allergy, Subsystem, PreferredContainerType, BotHandlingInfo } from '../lib/types';
import { getIngredients } from '../lib/ingredients';
import TextInput from './TextInput';
import Dropdown from './Dropdown';

const CONCENTRATIONS: Concentration[] = ["low", "medium", "high"];
const FOOD_CATEGORIES: FoodCategory[] = ["Vegetable", "Fruit", "Grain", "Protein", "Dairy", "Fat/Oil", "Sweetener", "Spice/Herb", "Beverage", "Condiment", "Processed", "Additive", "Other"];
const STORAGE_LOCATIONS: StorageLocation[] = ["refrigerator", "toppings", "peristaltic", "ghee_dispenser", "garnishing"];
const STATUSES: IngredientStatus[] = ["draft", "quality_checked", "approved", "inactive", "out_of_stock", "deleted"];
const DIETARY_CLASSIFICATIONS: DietaryClassification[] = ["vegan", "vegetarian", "non-vegetarian", "gluten-free", "lactose-free", "keto", "kosher", "none"];
const ALLERGIES: Allergy[] = ["milk", "egg", "fish", "shellfish", "tree_nuts", "peanuts", "wheat", "soy", "sesame", "none"];
const SUBSYSTEMS: Subsystem[] = ["Refrigerator", "Steamer", "Stirrer", "Ghee Dispenser", "Toppings", "Peristaltic", "Blender", "Garnishing", "Gantry", "Heater"];
const PREFERRED_CONTAINER_TYPES: PreferredContainerType[] = ["canister", "plastic_container", "milton", "freezer_container", "bottle"];

const concentrationOptions = CONCENTRATIONS.map(c => ({ value: c, label: c }));
const categoryOptions = FOOD_CATEGORIES.map(c => ({ value: c, label: c }));
const storageLocationOptions = STORAGE_LOCATIONS.map(sl => ({ value: sl, label: sl }));

interface IngredientFormProps {
  onSave: (ingredient: Omit<Ingredient, 'id' | 'createdAt' | 'updatedAt'>) => void;
  initialData?: Partial<Ingredient> | null;
  onDelete?: () => void;
  ingredientId?: string | null;
}

const newIngredient: Omit<Ingredient, 'id' | 'createdAt' | 'updatedAt'> = {
  name: '',
  description: '',
  category: 'Other',
  dietaryClassification: [],
  allergies: [],
  concentration: 'low',
  storageLocation: 'refrigerator',
  shelfLifeInHours: 0,
  status: 'draft',
  tags: [],
};

export default function IngredientForm({ onSave, initialData, onDelete, ingredientId }: IngredientFormProps) {
  const [ingredient, setIngredient] = useState<Omit<Ingredient, 'id' | 'createdAt' | 'updatedAt'>>({ ...newIngredient, ...(initialData || {}) });
  const [allIngredients, setAllIngredients] = useState<Ingredient[]>([]);
  const [nameError, setNameError] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState('general');

  useEffect(() => {
    const fetchIngredients = async () => {
      const ingredients = await getIngredients();
      setAllIngredients(ingredients);
    };
    fetchIngredients();
  }, []);

  useEffect(() => {
    setIngredient({ ...newIngredient, ...(initialData || {}) });
  }, [initialData]);

  const handleNameChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const newName = e.target.value;
    setIngredient({ ...ingredient, name: newName });

    if (
      allIngredients.some(
        (i) => i.name.toLowerCase() === newName.toLowerCase().trim() && i.id !== ingredientId
      )
    ) {
      setNameError('An ingredient with this name already exists.');
    } else {
      setNameError(null);
    }
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    const type = e.target.getAttribute('type');
    const [section, field] = name.split('.');

    if (section === 'botHandlingInfo' && field) {
        setIngredient(prev => ({
            ...prev,
            botHandlingInfo: {
                ...prev.botHandlingInfo,
                compatibleSubsystems: prev.botHandlingInfo?.compatibleSubsystems || [],
                [field]: type === 'number' ? (value === '' ? undefined : parseFloat(value)) : value,
            } as BotHandlingInfo
        }));
    } else {
        if (type === 'number') {
            setIngredient({ ...ingredient, [name]: value === '' ? undefined : parseFloat(value) });
        } else {
            setIngredient({ ...ingredient, [name]: value });
        }
    }
  };
  
  const handleCheckboxChange = (name: string, value: string) => {
    setIngredient(prev => {
        const currentValues = prev[name as keyof typeof prev] as string[] || [];
        const newValues = currentValues.includes(value)
            ? currentValues.filter(item => item !== value)
            : [...currentValues, value];
        return { ...prev, [name]: newValues };
    });
  };

  const handleBotHandlingCheckboxChange = (field: 'compatibleSubsystems' | 'preferredContainerTypes', value: string) => {
    setIngredient(prev => {
        const botInfo = prev.botHandlingInfo || { compatibleSubsystems: [] };
        const currentValues = (botInfo[field] as string[] | undefined) || [];

        const newValues = currentValues.includes(value)
            ? currentValues.filter(item => item !== value)
            : [...currentValues, value];

        return {
            ...prev,
            botHandlingInfo: {
                ...botInfo,
                [field]: newValues,
            },
        };
    });
  };

  const handleSelectChange = (name: string, value: any) => {
    const [section, field] = name.split('.');
    if (section === 'botHandlingInfo' && field) {
        setIngredient(prev => ({
            ...prev,
            botHandlingInfo: {
                ...prev.botHandlingInfo,
                compatibleSubsystems: prev.botHandlingInfo?.compatibleSubsystems || [],
                [field]: value,
            } as BotHandlingInfo
        }));
    } else {
        setIngredient({ ...ingredient, [name]: value });
    }
  };

  const handleTagsChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { value } = e.target;
    const tags = value.split(',').map(tag => tag.trim());
    setIngredient({ ...ingredient, tags });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!nameError) {
      onSave(ingredient);
    }
  };
  
  const renderSection = () => {
    switch (activeSection) {
      case 'general':
        return (
            <div className="space-y-6 pt-8">
                <div>
                <h3 className="text-lg leading-6 font-medium text-gray-900">General Information</h3>
                <p className="mt-1 text-sm text-gray-500">Provide some basic details about the ingredient.</p>
                </div>
                <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-6">
                <div className="sm:col-span-6">
                    <TextInput label="Name" name="name" value={ingredient.name} onChange={handleNameChange} required error={nameError} />
                </div>
                <div className="sm:col-span-6">
                    <TextInput label="Description" name="description" value={ingredient.description || ''} onChange={handleChange} textarea rows={3} />
                </div>
                <div className="sm:col-span-6">
                    <TextInput label="Image URL" name="imageUrl" value={ingredient.imageUrl || ''} onChange={handleChange} />
                </div>
                <div className="sm:col-span-6">
                    <TextInput label="Notes" name="notes" value={ingredient.notes || ''} onChange={handleChange} textarea rows={3} />
                </div>
                <div className="sm:col-span-3">
                    <TextInput label="Tags (comma-separated)" name="tags" value={ingredient.tags?.join(', ') || ''} onChange={handleTagsChange} />
                </div>
                </div>
            </div>
        );
      case 'classification':
        return (
            <div className="space-y-6 pt-8">
                <div>
                    <h3 className="text-lg leading-6 font-medium text-gray-900">Classification</h3>
                    <p className="mt-1 text-sm text-gray-500">Classify the ingredient based on its type, dietary properties, and allergens.</p>
                </div>
                <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-6">
                    <div className="sm:col-span-3">
                        <Dropdown label="Category" name="category" options={categoryOptions} value={ingredient.category} onChange={(name, value) => handleSelectChange(name, value as FoodCategory)} />
                    </div>
                    <div className="sm:col-span-6">
                        <label className="block text-sm font-medium text-gray-700">Dietary Classification</label>
                        <div className="mt-2 grid grid-cols-3 gap-2">
                            {DIETARY_CLASSIFICATIONS.map(dc => (
                                <label key={dc} className="flex items-center">
                                    <input type="checkbox" name="dietaryClassification" value={dc} checked={ingredient.dietaryClassification?.includes(dc)} onChange={() => handleCheckboxChange('dietaryClassification', dc)} className="h-4 w-4 text-green-600 border-gray-300 rounded focus:ring-green-500" />
                                    <span className="ml-2 text-sm text-gray-600">{dc}</span>
                                </label>
                            ))}
                        </div>
                    </div>
                    <div className="sm:col-span-6">
                        <label className="block text-sm font-medium text-gray-700">Allergies</label>
                        <div className="mt-2 grid grid-cols-3 gap-2">
                            {ALLERGIES.map(allergy => (
                                <label key={allergy} className="flex items-center">
                                    <input type="checkbox" name="allergies" value={allergy} checked={ingredient.allergies?.includes(allergy)} onChange={() => handleCheckboxChange('allergies', allergy)} className="h-4 w-4 text-green-600 border-gray-300 rounded focus:ring-green-500" />
                                    <span className="ml-2 text-sm text-gray-600">{allergy}</span>
                                </label>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        );
      case 'storage':
        return (
            <div className="space-y-6 pt-8">
                 <div>
                    <h3 className="text-lg leading-6 font-medium text-gray-900">Storage & Handling</h3>
                    <p className="mt-1 text-sm text-gray-500">Details about how the ingredient is stored and handled.</p>
                </div>
                <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-6">
                    <div className="sm:col-span-3">
                        <Dropdown label="Concentration" name="concentration" options={concentrationOptions} value={ingredient.concentration} onChange={(name, value) => handleSelectChange(name, value as Concentration)} />
                    </div>
                    <div className="sm:col-span-3">
                        <Dropdown label="Storage Location" name="storageLocation" options={storageLocationOptions} value={ingredient.storageLocation} onChange={(name, value) => handleSelectChange(name, value as StorageLocation)} />
                    </div>
                    <div className="sm:col-span-3">
                        <TextInput label="Shelf Life (hours)" name="shelfLifeInHours" type="number" value={ingredient.shelfLifeInHours || ''} onChange={handleChange} required />
                    </div>
                    {ingredient.storageLocation === 'refrigerator' && (
                        <div className="sm:col-span-3">
                        <TextInput label="Storage Temp (°C)" name="storageTemperature" type="number" value={ingredient.storageTemperature || ''} onChange={handleChange} />
                        </div>
                    )}
                </div>
            </div>
        );
        case 'automation':
            return (
                <div className="space-y-6 pt-8">
                    <div>
                        <h3 className="text-lg leading-6 font-medium text-gray-900">Bot / Automation</h3>
                        <p className="mt-1 text-sm text-gray-500">Information for handling by the automated system.</p>
                    </div>
                    <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-6">
                        <div className="sm:col-span-3">
                            <TextInput label="Ideal Dispense Rate (ml/s or g/s)" name="botHandlingInfo.idealDispenseRate" type="number" value={ingredient.botHandlingInfo?.idealDispenseRate || ''} onChange={handleChange} />
                        </div>
                        <div className="sm:col-span-3">
                            <TextInput label="Min Load Quantity" name="botHandlingInfo.minLoadQuantity" type="number" value={ingredient.botHandlingInfo?.minLoadQuantity || ''} onChange={handleChange} />
                        </div>
                        <div className="sm:col-span-3">
                            <TextInput label="Max Load Quantity" name="botHandlingInfo.maxLoadQuantity" type="number" value={ingredient.botHandlingInfo?.maxLoadQuantity || ''} onChange={handleChange} />
                        </div>
                        <div className="sm:col-span-3">
                            <TextInput label="Reload Frequency (hours)" name="botHandlingInfo.reloadFrequencyInHours" type="number" value={ingredient.botHandlingInfo?.reloadFrequencyInHours || ''} onChange={handleChange} />
                        </div>
                        <div className="sm:col-span-6">
                            <label className="block text-sm font-medium text-gray-700">Compatible Subsystems</label>
                            <div className="mt-2 grid grid-cols-3 gap-2">
                                {SUBSYSTEMS.map(s => (
                                    <label key={s} className="flex items-center">
                                        <input
                                            type="checkbox"
                                            value={s}
                                            checked={ingredient.botHandlingInfo?.compatibleSubsystems?.includes(s) || false}
                                            onChange={() => handleBotHandlingCheckboxChange('compatibleSubsystems', s)}
                                            className="h-4 w-4 text-green-600 border-gray-300 rounded focus:ring-green-500"
                                        />
                                        <span className="ml-2 text-sm text-gray-600">{s}</span>
                                    </label>
                                ))}
                            </div>
                        </div>
                        <div className="sm:col-span-6">
                            <label className="block text-sm font-medium text-gray-700">Preferred Container Types</label>
                            <div className="mt-2 grid grid-cols-3 gap-2">
                                {PREFERRED_CONTAINER_TYPES.map(pct => (
                                    <label key={pct} className="flex items-center">
                                        <input
                                            type="checkbox"
                                            value={pct}
                                            checked={ingredient.botHandlingInfo?.preferredContainerTypes?.includes(pct) || false}
                                            onChange={() => handleBotHandlingCheckboxChange('preferredContainerTypes', pct)}
                                            className="h-4 w-4 text-green-600 border-gray-300 rounded focus:ring-green-500"
                                        />
                                        <span className="ml-2 text-sm text-gray-600">{pct}</span>
                                    </label>
                                ))}
                            </div>
                        </div>
                        <div className="sm:col-span-6">
                            <label className="flex items-center">
                                <input type="checkbox" name="botHandlingInfo.cleanCycleRequired" checked={ingredient.botHandlingInfo?.cleanCycleRequired || false} onChange={(e) => setIngredient(prev => ({ ...prev, botHandlingInfo: { compatibleSubsystems: prev.botHandlingInfo?.compatibleSubsystems || [], ...prev.botHandlingInfo, cleanCycleRequired: e.target.checked } }))} className="h-4 w-4 text-green-600 border-gray-300 rounded focus:ring-green-500" />
                                <span className="ml-2 text-sm text-gray-600">Clean Cycle Required</span>
                            </label>
                        </div>
                    </div>
                </div>
            );
      case 'status':
        return (
            <div className="space-y-6 pt-8">
                <div>
                    <h3 className="text-lg leading-6 font-medium text-gray-900">Status</h3>
                    <p className="mt-1 text-sm text-gray-500">Update the status of the ingredient.</p>
                </div>
                <div className="flex flex-wrap gap-4">
                {STATUSES.map(status => (
                    <button
                    key={status}
                    type="button"
                    onClick={() => setIngredient({ ...ingredient, status })}
                    className={`py-2 px-4 rounded-lg font-semibold transition-all duration-200 ${ingredient.status === status ? 'bg-green-600 text-white shadow-md' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}>
                    {status}
                    </button>
                ))}
                </div>
            </div>
        );
      default:
        return null;
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
        <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8" aria-label="Tabs">
                <button type="button" onClick={() => setActiveSection('general')} className={`${activeSection === 'general' ? 'border-green-500 text-green-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}>General</button>
                <button type="button" onClick={() => setActiveSection('classification')} className={`${activeSection === 'classification' ? 'border-green-500 text-green-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}>Classification</button>
                <button type="button" onClick={() => setActiveSection('storage')} className={`${activeSection === 'storage' ? 'border-green-500 text-green-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}>Storage & Handling</button>
                <button type="button" onClick={() => setActiveSection('automation')} className={`${activeSection === 'automation' ? 'border-green-500 text-green-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}>Automation</button>
                <button type="button" onClick={() => setActiveSection('status')} className={`${activeSection === 'status' ? 'border-green-500 text-green-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}>Status</button>
            </nav>
        </div>

      {renderSection()}

      <div className="pt-5">
        <div className="flex justify-between items-center">
          <div>
            {onDelete && (
              <button type="button" onClick={onDelete} className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-lg shadow-md transition duration-300">
                Delete
              </button>
            )}
          </div>
          <div className="flex">
            <button type="submit" disabled={!!nameError} className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg shadow-md transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed">
              {initialData ? 'Save Changes' : 'Save'}
            </button>
          </div>
        </div>
      </div>
    </form>
  );
}
