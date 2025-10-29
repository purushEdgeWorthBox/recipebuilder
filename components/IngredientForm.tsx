'use client';

import { useState, useEffect, ChangeEvent, FormEvent } from 'react';
import { Ingredient, Concentration, StorageLocation, IngredientStatus, FoodCategory, DietaryClassification, Allergy, Subsystem, PreferredContainerType, BotHandlingInfo, Unit } from '../lib/types';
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
const UNITS: Unit[] = ["g", "ml"];

const concentrationOptions = CONCENTRATIONS.map(c => ({ value: c, label: c }));
const categoryOptions = FOOD_CATEGORIES.map(c => ({ value: c, label: c }));
const storageLocationOptions = STORAGE_LOCATIONS.map(sl => ({ value: sl, label: sl }));
const unitOptions = UNITS.map(u => ({ value: u, label: u }));

const SECTIONS = ['general', 'classification', 'storage', 'automation', 'status'];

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
  unit: 'g',
};

export default function IngredientForm({ onSave, initialData, onDelete, ingredientId }: IngredientFormProps) {
  const [ingredient, setIngredient] = useState<Omit<Ingredient, 'id' | 'createdAt' | 'updatedAt'>>({ ...newIngredient, ...(initialData || {}) });
  const [allIngredients, setAllIngredients] = useState<Ingredient[]>([]);
  const [activeSection, setActiveSection] = useState(SECTIONS[0]);
  const [errors, setErrors] = useState<Record<string, string>>({});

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

  const validateSection = (section: string): Record<string, string> => {
    const newErrors: Record<string, string> = {};
    switch (section) {
      case 'general':
        if (!ingredient.name) {
            newErrors.name = 'Ingredient name is required';
        } else if (allIngredients.some(i => i.name.toLowerCase() === ingredient.name.toLowerCase().trim() && i.id !== ingredientId)) {
            newErrors.name = 'An ingredient with this name already exists.';
        }
        if (!ingredient.description) newErrors.description = 'Description is required';
        break;
      case 'classification':
        if (!ingredient.category) newErrors.category = 'Category is required';
        if (ingredient.dietaryClassification.length === 0) newErrors.dietaryClassification = 'At least one dietary classification is required';
        if (!ingredient.allergies || ingredient.allergies.length === 0) newErrors.allergies = 'At least one allergy is required';
        break;
      case 'storage':
        if (!ingredient.concentration) newErrors.concentration = 'Concentration is required';
        if (!ingredient.storageLocation) newErrors.storageLocation = 'Storage location is required';
        if (ingredient.shelfLifeInHours <= 0) newErrors.shelfLifeInHours = 'Shelf life must be greater than 0';
        if (!ingredient.unit) newErrors.unit = 'Unit is required';
        break;
      case 'automation':
        if (ingredient.botHandlingInfo?.idealDispenseRate && ingredient.botHandlingInfo.idealDispenseRate <= 0) newErrors.idealDispenseRate = 'Ideal dispense rate must be a positive number';
        if (ingredient.botHandlingInfo?.minLoadQuantity && ingredient.botHandlingInfo?.maxLoadQuantity && ingredient.botHandlingInfo.maxLoadQuantity < ingredient.botHandlingInfo.minLoadQuantity) newErrors.maxLoadQuantity = 'Max load quantity must be greater than or equal to min load quantity';
        if (!ingredient.botHandlingInfo?.compatibleSubsystems || ingredient.botHandlingInfo.compatibleSubsystems.length === 0) newErrors.compatibleSubsystems = 'At least one compatible subsystem is required';
        if (!ingredient.botHandlingInfo?.preferredContainerTypes || ingredient.botHandlingInfo.preferredContainerTypes.length === 0) newErrors.preferredContainerTypes = 'At least one preferred container type is required';
        break;
      default:
        break;
    }
    return newErrors;
  }

  const handleNext = () => {
    const newErrors = validateSection(activeSection);
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setErrors({});
    const currentIndex = SECTIONS.indexOf(activeSection);
    if (currentIndex < SECTIONS.length - 1) {
      setActiveSection(SECTIONS[currentIndex + 1]);
    }
  };

  const handlePrevious = () => {
    const currentIndex = SECTIONS.indexOf(activeSection);
    if (currentIndex > 0) {
      setActiveSection(SECTIONS[currentIndex - 1]);
    }
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setErrors({});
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
    setErrors({});
    setIngredient(prev => {
        const currentValues = prev[name as keyof typeof prev] as string[] || [];
        const newValues = currentValues.includes(value)
            ? currentValues.filter(item => item !== value)
            : [...currentValues, value];
        return { ...prev, [name]: newValues };
    });
  };

  const handleBotHandlingCheckboxChange = (field: 'compatibleSubsystems' | 'preferredContainerTypes', value: string) => {
    setErrors({});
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
    setErrors({});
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
    setErrors({});
    const { value } = e.target;
    const tags = value.split(',').map(tag => tag.trim());
    setIngredient({ ...ingredient, tags });
  };

  const handleSubmit = (e?: FormEvent) => {
    e?.preventDefault();
    const allErrors: Record<string, string> = {};
    SECTIONS.forEach(section => {
        const sectionErrors = validateSection(section);
        Object.assign(allErrors, sectionErrors);
    });

    if (Object.keys(allErrors).length > 0) {
        setErrors(allErrors);
        const firstErrorSection = SECTIONS.find(section => 
            Object.keys(validateSection(section)).length > 0
        );
        if(firstErrorSection) setActiveSection(firstErrorSection);
        return;
    }
    
    onSave(ingredient);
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
                    <TextInput label="Name" name="name" value={ingredient.name} onChange={handleChange} required error={errors.name} />
                </div>
                <div className="sm:col-span-6">
                    <TextInput label="Description" name="description" value={ingredient.description || ''} onChange={handleChange} textarea rows={3} error={errors.description} required/>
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
                        <Dropdown label="Category" name="category" options={categoryOptions} value={ingredient.category} onChange={(name, value) => handleSelectChange(name, value as FoodCategory)} error={errors.category} />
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
                        {errors.dietaryClassification && <p className="mt-2 text-sm text-red-600">{errors.dietaryClassification}</p>}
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
                        {errors.allergies && <p className="mt-2 text-sm text-red-600">{errors.allergies}</p>}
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
                        <Dropdown label="Concentration" name="concentration" options={concentrationOptions} value={ingredient.concentration} onChange={(name, value) => handleSelectChange(name, value as Concentration)} error={errors.concentration} />
                    </div>
                    <div className="sm:col-span-3">
                        <Dropdown label="Storage Location" name="storageLocation" options={storageLocationOptions} value={ingredient.storageLocation} onChange={(name, value) => handleSelectChange(name, value as StorageLocation)} error={errors.storageLocation} />
                    </div>
                    <div className="sm:col-span-3">
                        <TextInput label="Shelf Life (hours)" name="shelfLifeInHours" type="number" value={ingredient.shelfLifeInHours || ''} onChange={handleChange} required error={errors.shelfLifeInHours} />
                    </div>
                    <div className="sm:col-span-3">
                         <Dropdown label="Unit" name="unit" options={unitOptions} value={ingredient.unit || ''} onChange={(name, value) => handleSelectChange(name, value as Unit)} error={errors.unit} />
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
                            <TextInput label="Ideal Dispense Rate (ml/s or g/s)" name="botHandlingInfo.idealDispenseRate" type="number" value={ingredient.botHandlingInfo?.idealDispenseRate || ''} onChange={handleChange} error={errors.idealDispenseRate} required/>
                        </div>
                        <div className="sm:col-span-3">
                            <TextInput label="Min Load Quantity" name="botHandlingInfo.minLoadQuantity" type="number" value={ingredient.botHandlingInfo?.minLoadQuantity || ''} onChange={handleChange} />
                        </div>
                        <div className="sm:col-span-3">
                            <TextInput label="Max Load Quantity" name="botHandlingInfo.maxLoadQuantity" type="number" value={ingredient.botHandlingInfo?.maxLoadQuantity || ''} onChange={handleChange} error={errors.maxLoadQuantity} />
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
                            {errors.compatibleSubsystems && <p className="mt-2 text-sm text-red-600">{errors.compatibleSubsystems}</p>}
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
                            {errors.preferredContainerTypes && <p className="mt-2 text-sm text-red-600">{errors.preferredContainerTypes}</p>}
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
                    onClick={() => {
                        setErrors({});
                        setIngredient({ ...ingredient, status });
                    }}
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
    <div className="space-y-8">
        <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8" aria-label="Tabs">
                {SECTIONS.map(section => (
                    <button 
                        key={section} 
                        type="button" 
                        onClick={() => setActiveSection(section)} 
                        className={`${activeSection === section ? 'border-green-500 text-green-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
                    >
                        {section.charAt(0).toUpperCase() + section.slice(1)}
                    </button>
                ))}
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
          <div className="flex space-x-4">
                {SECTIONS.indexOf(activeSection) > 0 && (
                    <button type="button" onClick={handlePrevious} className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold py-2 px-4 rounded-lg">
                        Previous
                    </button>
                )}
                {SECTIONS.indexOf(activeSection) < SECTIONS.length - 1 ? (
                    <button type="button" onClick={handleNext} className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg">
                        Next
                    </button>
                ) : (
                    <button type="button" onClick={handleSubmit} className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg shadow-md transition duration-300">
                        {initialData ? 'Save Changes' : 'Save'}
                    </button>
                )}
            </div>
        </div>
      </div>
    </div>
  );
}
