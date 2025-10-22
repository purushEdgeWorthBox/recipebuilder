'use client'

import { useState, useEffect, ChangeEvent, FormEvent } from 'react';
import { Ingredient, Concentration, StorageLocation, Unit, IngredientStatus } from '../lib/types';
import CustomSelect from './CustomSelect';
import { getIngredients } from '../lib/ingredients';

const CONCENTRATIONS: Concentration[] = ["low", "medium", "high"];
const STORAGE_LOCATIONS: StorageLocation[] = ["refrigerator", "toppings", "peristaltic", "ghee_dispenser", "garnishing"];
const UNITS: Unit[] = ["g", "ml", "pcs", "tbsp", "tsp", "cup"];
const STATUSES: IngredientStatus[] = ["draft", "quality_checked", "approved", "inactive"];

const concentrationOptions = CONCENTRATIONS.map(c => ({ value: c, label: c }));
const storageLocationOptions = STORAGE_LOCATIONS.map(sl => ({ value: sl, label: sl }));
const unitOptions = UNITS.map(u => ({ value: u, label: u }));

interface IngredientFormProps {
  onSave: (ingredient: Omit<Ingredient, 'id' | 'createdAt' | 'updatedAt'>) => void;
  initialData?: Partial<Ingredient> | null;
  onDelete?: () => void;
  ingredientId?: string | null;
}

const newIngredient: Omit<Ingredient, 'id' | 'createdAt' | 'updatedAt'> = {
    name: '',
    description: '',
    concentration: 'low',
    storageLocation: 'refrigerator',
    unit: 'g',
    status: 'draft',
    shelfLifeInHours: 0,
    tags: [],
};

export default function IngredientForm({ onSave, initialData, onDelete, ingredientId }: IngredientFormProps) {
  const [ingredient, setIngredient] = useState<Omit<Ingredient, 'id' | 'createdAt' | 'updatedAt'>>({ ...newIngredient, ...(initialData || {}) });
  const [allIngredients, setAllIngredients] = useState<Ingredient[]>([]);
  const [nameError, setNameError] = useState<string | null>(null);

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

  const handleNameChange = (e: ChangeEvent<HTMLInputElement>) => {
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
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    setIngredient({ ...ingredient, [name]: type === 'checkbox' ? checked : value });
  };

  const handleSelectChange = (name: string, value: string) => {
    setIngredient({ ...ingredient, [name]: value });
  };  

  const handleTagsChange = (e: ChangeEvent<HTMLInputElement>) => {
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

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
        <div className="space-y-6 pt-8">
          <div>
            <h3 className="text-lg leading-6 font-medium text-gray-900">General Information</h3>
            <p className="mt-1 text-sm text-gray-500">Provide some basic details about the ingredient.</p>
          </div>
          <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-6">
            <div className="sm:col-span-6">
              <label htmlFor="name" className="block text-sm font-medium text-gray-700">Name</label>
              <input type="text" name="name" id="name" value={ingredient.name} onChange={handleNameChange} required className="mt-1 block w-full shadow-sm sm:text-sm focus:ring-green-500 focus:border-green-500 border-gray-300 rounded-md py-2 px-3" />
              {nameError && <p className="mt-2 text-sm text-red-600">{nameError}</p>}
            </div>
            <div className="sm:col-span-6">
              <label htmlFor="description" className="block text-sm font-medium text-gray-700">Description</label>
              <textarea name="description" id="description" value={ingredient.description || ''} onChange={handleChange} rows={3} className="mt-1 block w-full shadow-sm sm:text-sm focus:ring-green-500 focus:border-green-500 border-gray-300 rounded-md py-2 px-3" />
            </div>
            <div className="sm:col-span-3">
              <label htmlFor="concentration" className="block text-sm font-medium text-gray-700">Concentration</label>
              <CustomSelect 
                options={concentrationOptions} 
                value={ingredient.concentration} 
                onChange={(value) => handleSelectChange('concentration', value)} 
                placeholder="Select..." 
              />
            </div>
            <div className="sm:col-span-3">
              <label htmlFor="storageLocation" className="block text-sm font-medium text-gray-700">Storage Location</label>
              <CustomSelect 
                options={storageLocationOptions} 
                value={ingredient.storageLocation} 
                onChange={(value) => handleSelectChange('storageLocation', value)} 
                placeholder="Select..." 
              />
            </div>
            <div className="sm:col-span-3">
                <label htmlFor="unit" className="block text-sm font-medium text-gray-700">Unit</label>
                <CustomSelect 
                  options={unitOptions} 
                  value={ingredient.unit} 
                  onChange={(value) => handleSelectChange('unit', value)} 
                  placeholder="Select..." 
                />
            </div>
            <div className="sm:col-span-3">
                <label htmlFor="tags" className="block text-sm font-medium text-gray-700">Tags (comma-separated)</label>
                <input type="text" name="tags" id="tags" value={ingredient.tags?.join(', ') || ''} onChange={handleTagsChange} className="py-2 px-3 mt-1 block w-full shadow-sm sm:text-sm focus:ring-green-500 focus:border-green-500 border-gray-300 rounded-md" />
            </div>
          </div>
        </div>

        <div className="space-y-6 pt-8">
          <div>
            <h3 className="text-lg leading-6 font-medium text-gray-900">Storage</h3>
          </div>
          <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-6">
            <div className="sm:col-span-3">
                <label htmlFor="shelfLifeInHours" className="block text-sm font-medium text-gray-700">Shelf Life (hours)</label>
                <input type="number" name="shelfLifeInHours" id="shelfLifeInHours" value={ingredient.shelfLifeInHours} onChange={handleChange} required className="py-2 px-3 mt-1 block w-full shadow-sm sm:text-sm focus:ring-green-500 focus:border-green-500 border-gray-300 rounded-md" />
            </div>
            {ingredient.storageLocation === 'refrigerator' && (
                <div className="sm:col-span-3">
                    <label htmlFor="storageTemperature" className="block text-sm font-medium text-gray-700">Storage Temp (°C)</label>
                    <input type="number" name="storageTemperature" id="storageTemperature" value={ingredient.storageTemperature || ''} onChange={handleChange} className="py-2 px-3 mt-1 block w-full shadow-sm sm:text-sm focus:ring-green-500 focus:border-green-500 border-gray-300 rounded-md" />
                </div>
            )}
          </div>
        </div>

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
