'use client';

import { useState, useEffect, ChangeEvent, FormEvent, JSX } from 'react';
import {
  Ingredient,
  Concentration,
  StorageLocation,
  IngredientStatus,
  IngredientCategory,
  Allergy,
  Subsystem,
  PreferredContainerType,
  BotHandlingInfo,
  Unit,
  StorageType,
} from '../lib/types';
import { getIngredients } from '../lib/ingredients';
import TextInput from './TextInput';
import Dropdown from './Dropdown';

// --- Constant Lists ---
const CONCENTRATIONS: Concentration[] = ['low', 'medium', 'high'];
const FOOD_CATEGORIES: IngredientCategory[] = [
  'Vegetable', 'Fruit', 'Grain', 'Protein', 'Dairy',
  'Fat/Oil', 'Sweetener', 'Spice/Herb', 'Beverage',
  'Condiment', 'Processed', 'Additive', 'Other',
];
const STORAGE_LOCATIONS: StorageLocation[] = ['refrigerator', 'toppings', 'peristaltic', 'ghee_dispenser', 'garnishing'];
const STATUSES: IngredientStatus[] = ['draft', 'quality_checked', 'approved', 'inactive', 'out_of_stock', 'deleted'];
const ALLERGIES: Allergy[] = ['milk', 'egg', 'fish', 'shellfish', 'tree_nuts', 'peanuts', 'wheat', 'soy', 'sesame', 'none'];
const UNITS: Unit[] = ['g', 'ml'];
const SHELF_LIFE_TYPE: StorageType[] = ['hours', 'days'];

const concentrationOptions = CONCENTRATIONS.map(c => ({ value: c, label: c }));
const categoryOptions = FOOD_CATEGORIES.map(c => ({ value: c, label: c }));
const storageLocationOptions = STORAGE_LOCATIONS.map(sl => ({ value: sl, label: sl }));
const unitOptions = UNITS.map(u => ({ value: u, label: u }));
const shelfLifeTypeOptions = SHELF_LIFE_TYPE.map(sl => ({ value: sl, label: sl }));

const BASE_SECTIONS = ['general', 'classification', 'storage'];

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
  allergies: [],
  concentration: 'low',
  storageLocation: 'refrigerator',
  storage_location: 'refrigerator',
  type: 'solo',
  shelfLifeInHours: 0,
  shelfLifeType: '',
  status: 'draft',
  tags: [],
  unit: 'g',
  min_usage: 0,
  max_usage: 0,
  storage_temperature: '',
  shelf_life: 0,
  notes: '',
};

export default function IngredientForm({
  onSave,
  initialData,
  onDelete,
  ingredientId,
}: IngredientFormProps) {
  const isEditMode = Boolean(initialData && ingredientId);
  const SECTIONS = isEditMode ? [...BASE_SECTIONS, 'status'] : BASE_SECTIONS;

  const [ingredient, setIngredient] = useState<Omit<Ingredient, 'id' | 'createdAt' | 'updatedAt'>>({
    ...newIngredient,
    ...(initialData || {}),
    status: initialData?.status || 'draft',
  });

  const [allIngredients, setAllIngredients] = useState<Ingredient[]>([]);
  const [activeSection, setActiveSection] = useState(SECTIONS[0]);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    (async () => {
      const ingredients = await getIngredients();
      setAllIngredients(ingredients);
    })();
  }, []);

  useEffect(() => {
    setIngredient({
      ...newIngredient,
      ...(initialData || {}),
      status: initialData?.status || 'draft',
    });
  }, [initialData]);

  /** ---------------- VALIDATION MAPPER ---------------- */
  const validateRules: Record<string, () => Record<string, string>> = {
    general: () => {
      const newErrors: Record<string, string> = {};
      if (!ingredient.name) newErrors.name = 'Ingredient name is required';
      else if (
        allIngredients.some(
          i =>
            i.name.trim().toLowerCase() === ingredient.name.trim().toLowerCase() &&
            i.id !== ingredientId
        )
      )
        newErrors.name = 'An ingredient with this name already exists.';
      if (!ingredient.description) newErrors.description = 'Description is required';
      return newErrors;
    },
    classification: () => {
      const newErrors: Record<string, string> = {};
      if (!ingredient.category) newErrors.category = 'Category is required';
      if (!ingredient.allergies?.length) newErrors.allergies = 'At least one allergy is required';
      return newErrors;
    },
    storage: () => {
      const newErrors: Record<string, string> = {};
      if (!ingredient.concentration) newErrors.concentration = 'Concentration is required';
      if (!ingredient.storageLocation) newErrors.storageLocation = 'Storage location is required';
      if (ingredient.shelfLifeInHours <= 0)
        newErrors.shelfLifeInHours = 'Shelf life must be greater than 0';
      if (!ingredient.unit) newErrors.unit = 'Unit is required';
      return newErrors;
    },
    status: () => ({}),
  };

  const validateSection = (section: string) => validateRules[section]?.() ?? {};

  /** ---------------- HANDLERS ---------------- */
  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setErrors({});
    const { name, value, type } = e.target;
    const [section, field] = name.split('.');

    const numericValue = type === 'number' ? (value === '' ? undefined : parseFloat(value)) : value;

    if (section === 'botHandlingInfo' && field) {
      setIngredient(prev => ({
        ...prev,
        botHandlingInfo: {
          ...prev.botHandlingInfo,
          compatibleSubsystems: prev.botHandlingInfo?.compatibleSubsystems || [],
          [field]: numericValue,
        } as BotHandlingInfo,
      }));
    } else {
      setIngredient(prev => ({ ...prev, [name]: numericValue }));
    }
  };

  const handleCheckboxChange = (name: string, value: string) => {
    setErrors({});
    setIngredient(prev => {
      const values = (prev[name as keyof typeof prev] as string[]) || [];
      const newValues = values.includes(value)
        ? values.filter(item => item !== value)
        : [...values, value];
      return { ...prev, [name]: newValues };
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
        } as BotHandlingInfo,
      }));
    } else {
      setIngredient(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleTagsChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const tags = e.target.value.split(',').map(tag => tag.trim());
    setIngredient({ ...ingredient, tags });
  };

  const handleNext = () => {
    const newErrors = validateSection(activeSection);
    if (Object.keys(newErrors).length) {
      setErrors(newErrors);
      return;
    }
    setErrors({});
    const nextIndex = SECTIONS.indexOf(activeSection) + 1;
    if (nextIndex < SECTIONS.length) setActiveSection(SECTIONS[nextIndex]);
  };

  const handlePrevious = () => {
    const prevIndex = SECTIONS.indexOf(activeSection) - 1;
    if (prevIndex >= 0) setActiveSection(SECTIONS[prevIndex]);
  };

  const handleSubmit = (e?: FormEvent) => {
    e?.preventDefault();
    const allErrors = SECTIONS.reduce((acc, section) => ({ ...acc, ...validateSection(section) }), {});
    if (Object.keys(allErrors).length) {
      setErrors(allErrors);
      const firstError = SECTIONS.find(s => Object.keys(validateSection(s)).length);
      if (firstError) setActiveSection(firstError);
      return;
    }

    const ingredientToSave = {
      ...ingredient,
      status: isEditMode ? ingredient.status : 'draft',
    };
    onSave(ingredientToSave);
  };

  const sectionRenderers: Record<string, JSX.Element> = {
    general: (
      <div className="space-y-6 pt-8">
        <h3 className="text-lg font-medium text-gray-900">General Information</h3>
        <div className="grid grid-cols-1 gap-y-6 sm:grid-cols-6">
          <div className="sm:col-span-6">
            <TextInput label="Name" name="name" value={ingredient.name} onChange={handleChange} required error={errors.name} />
          </div>
          <div className="sm:col-span-6">
            <TextInput label="Description" name="description" value={ingredient.description || ''} onChange={handleChange} textarea rows={3} error={errors.description} required />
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
    ),

    classification: (
      <div className="space-y-6 pt-8">
        <h3 className="text-lg font-medium text-gray-900">Classification</h3>
        <div className="grid grid-cols-1 gap-y-6 sm:grid-cols-6">
          <div className="sm:col-span-3">
            <Dropdown label="Category" name="category" options={categoryOptions} value={ingredient.category} onChange={(n, v) => handleSelectChange(n, v as IngredientCategory)} error={errors.category} />
          </div>
          <div className="sm:col-span-6">
            <label className="block text-sm font-medium text-gray-700">Allergies</label>
            <div className="mt-2 grid grid-cols-3 gap-2">
              {ALLERGIES.map(a => (
                <label key={a} className="flex items-center">
                  <input type="checkbox" value={a} checked={ingredient.allergies?.includes(a)} onChange={() => handleCheckboxChange('allergies', a)} className="h-4 w-4 text-green-600 border-gray-300 rounded focus:ring-green-500" />
                  <span className="ml-2 text-sm text-gray-600">{a}</span>
                </label>
              ))}
            </div>
            {errors.allergies && <p className="mt-2 text-sm text-red-600">{errors.allergies}</p>}
          </div>
        </div>
      </div>
    ),

    storage: (
      <div className="space-y-6 pt-8">
        <h3 className="text-lg font-medium text-gray-900">Storage & Handling</h3>
        <div className="grid grid-cols-1 gap-y-6 sm:grid-cols-6">
          <div className="sm:col-span-3">
            <Dropdown label="Concentration" name="concentration" options={concentrationOptions} value={ingredient.concentration ?? ''} onChange={(n, v) => handleSelectChange(n, v as Concentration)} error={errors.concentration} />
          </div>
          <div className="sm:col-span-3">
            <Dropdown label="Storage Location" name="storageLocation" options={storageLocationOptions} value={ingredient.storageLocation} onChange={(n, v) => handleSelectChange(n, v as StorageLocation)} error={errors.storageLocation} />
          </div>
          <div className="sm:col-span-3">
            <Dropdown label="Shelf Life Type" name="shelfLifeType" options={shelfLifeTypeOptions} value={ingredient.shelfLifeType || ''} onChange={(n, v) => handleSelectChange(n, v as StorageType)} />
          </div>
          <div className="sm:col-span-3">
            <TextInput label="Shelf Life (hours)" name="shelfLifeInHours" type="number" value={ingredient.shelfLifeInHours || ''} onChange={handleChange} error={errors.shelfLifeInHours} />
          </div>
          <div className="sm:col-span-3">
            <Dropdown label="Unit" name="unit" options={unitOptions} value={ingredient.unit || ''} onChange={(n, v) => handleSelectChange(n, v as Unit)} error={errors.unit} />
          </div>
        </div>
      </div>
    ),

    status: (
      <div className="space-y-6 pt-8">
        <h3 className="text-lg font-medium text-gray-900">Status</h3>
        <div className="flex flex-wrap gap-4">
          {STATUSES.map(status => (
            <button
              key={status}
              type="button"
              onClick={() => setIngredient({ ...ingredient, status })}
              className={`py-2 px-4 rounded-lg font-semibold transition-all duration-200 ${
                ingredient.status === status
                  ? 'bg-green-600 text-white shadow-md'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>
    ),
  };

  return (
    <div className="space-y-8">
      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8" aria-label="Tabs">
          {SECTIONS.map(section => (
            <button
              key={section}
              type="button"
              onClick={() => setActiveSection(section)}
              className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${
                activeSection === section
                  ? 'border-green-500 text-green-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              {section.charAt(0).toUpperCase() + section.slice(1)}
            </button>
          ))}
        </nav>
      </div>

      {/* Render Section */}
      {sectionRenderers[activeSection] ?? null}

      {/* Footer */}
      <div className="pt-5">
        <div className="flex justify-between items-center">
          {onDelete && isEditMode && (
            <button
              type="button"
              onClick={onDelete}
              className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-lg shadow-md"
            >
              Delete
            </button>
          )}
          <div className="flex space-x-4">
            {SECTIONS.indexOf(activeSection) > 0 && (
              <button
                type="button"
                onClick={handlePrevious}
                className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold py-2 px-4 rounded-lg"
              >
                Previous
              </button>
            )}
            {SECTIONS.indexOf(activeSection) < SECTIONS.length - 1 ? (
              <button
                type="button"
                onClick={handleNext}
                className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg"
              >
                Next
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmit}
                className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg shadow-md"
              >
                {isEditMode ? 'Save Changes' : 'Save as Draft'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
