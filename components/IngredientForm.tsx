'use client'

import { useState, useEffect, ChangeEvent, FormEvent } from 'react';
import { Ingredient, Concentration, StorageLocation, Unit, IngredientStatus } from '../lib/types';

const CONCENTRATIONS: Concentration[] = ["low", "medium", "high"];
const STORAGE_LOCATIONS: StorageLocation[] = ["refrigerator", "toppings", "peristaltic", "ghee_dispenser", "garnishing"];
const UNITS: Unit[] = ["g", "ml", "pcs", "tbsp", "tsp", "cup"];
const STATUSES: IngredientStatus[] = ["draft", "quality_checked", "approved", "inactive"];

interface IngredientFormProps {
  onSave: (ingredient: Omit<Ingredient, 'id' | 'createdAt' | 'updatedAt'>) => void;
  initialData?: Ingredient | null;
  onDelete?: () => void;
}

const newIngredient: Omit<Ingredient, 'id' | 'createdAt' | 'updatedAt'> = {
    name: '',
    description: '',
    concentration: 'low',
    storageLocation: 'refrigerator',
    hasExpiry: false,
    unit: 'g',
    status: 'draft',
    tags: [],
};

export default function IngredientForm({ onSave, initialData, onDelete }: IngredientFormProps) {
  const [ingredient, setIngredient] = useState<Omit<Ingredient, 'id' | 'createdAt' | 'updatedAt'>>(initialData ? { ...initialData } : { ...newIngredient });

  useEffect(() => {
    if (initialData) {
      setIngredient({ ...initialData, tags: initialData.tags || [] });
    }
  }, [initialData]);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    setIngredient({ ...ingredient, [name]: type === 'checkbox' ? checked : value });
  };
  
  const handleTagsChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target;
    const tags = value.split(',').map(tag => tag.trim());
    setIngredient({ ...ingredient, tags });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSave(ingredient);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 divide-y divide-gray-200">
        <div className="space-y-6 pt-8">
          <div>
            <h3 className="text-lg leading-6 font-medium text-gray-900">General Information</h3>
            <p className="mt-1 text-sm text-gray-500">Provide some basic details about the ingredient.</p>
          </div>
          <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-6">
            <div className="sm:col-span-6">
              <label htmlFor="name" className="block text-sm font-medium text-gray-700">Name</label>
              <input type="text" name="name" id="name" value={ingredient.name} onChange={handleChange} required className="mt-1 block w-full shadow-sm sm:text-sm focus:ring-blue-500 focus:border-blue-500 border-gray-300 rounded-md py-2 px-3" />
            </div>
            <div className="sm:col-span-6">
              <label htmlFor="description" className="block text-sm font-medium text-gray-700">Description</label>
              <textarea name="description" id="description" value={ingredient.description} onChange={handleChange} rows={3} className="mt-1 block w-full shadow-sm sm:text-sm focus:ring-blue-500 focus:border-blue-500 border-gray-300 rounded-md py-2 px-3" />
            </div>
            <div className="sm:col-span-3">
              <label htmlFor="concentration" className="block text-sm font-medium text-gray-700">Concentration</label>
              <select id="concentration" name="concentration" value={ingredient.concentration} onChange={handleChange} className="py-2 px-3 mt-1 block w-full shadow-sm sm:text-sm focus:ring-blue-500 focus:border-blue-500 border-gray-300 rounded-md">
                {CONCENTRATIONS.map(type => <option key={type} value={type}>{type}</option>)}
              </select>
            </div>
            <div className="sm:col-span-3">
              <label htmlFor="storageLocation" className="block text-sm font-medium text-gray-700">Storage Location</label>
              <select id="storageLocation" name="storageLocation" value={ingredient.storageLocation} onChange={handleChange} className="py-2 px-3 mt-1 block w-full shadow-sm sm:text-sm focus:ring-blue-500 focus:border-blue-500 border-gray-300 rounded-md">
                {STORAGE_LOCATIONS.map(type => <option key={type} value={type}>{type}</option>)}
              </select>
            </div>
            <div className="sm:col-span-3">
                <label htmlFor="unit" className="block text-sm font-medium text-gray-700">Unit</label>
                <select id="unit" name="unit" value={ingredient.unit} onChange={handleChange} required className="py-2 px-3 mt-1 block w-full shadow-sm sm:text-sm focus:ring-blue-500 focus:border-blue-500 border-gray-300 rounded-md">
                    {UNITS.map(unit => <option key={unit} value={unit}>{unit}</option>)}
                </select>
            </div>
            <div className="sm:col-span-3">
                <label htmlFor="tags" className="block text-sm font-medium text-gray-700">Tags (comma-separated)</label>
                <input type="text" name="tags" id="tags" value={ingredient.tags?.join(', ')} onChange={handleTagsChange} className="py-2 px-3 mt-1 block w-full shadow-sm sm:text-sm focus:ring-blue-500 focus:border-blue-500 border-gray-300 rounded-md" />
            </div>
          </div>
        </div>

        <div className="space-y-6 pt-8">
          <div>
            <h3 className="text-lg leading-6 font-medium text-gray-900">Expiry & Storage</h3>
          </div>
          <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-6">
            <div className="sm:col-span-6">
                <div className="flex items-start">
                    <div className="flex items-center h-5">
                        <input id="hasExpiry" name="hasExpiry" type="checkbox" checked={ingredient.hasExpiry} onChange={handleChange} className="focus:ring-blue-500 h-4 w-4 text-blue-600 border-gray-300 rounded" />
                    </div>
                    <div className="ml-3 text-sm">
                        <label htmlFor="hasExpiry" className="font-medium text-gray-700">Has Expiry Date</label>
                    </div>
                </div>
            </div>
            {ingredient.hasExpiry && (
                <div className="sm:col-span-3">
                    <label htmlFor="expiryDate" className="block text-sm font-medium text-gray-700">Expiry Date</label>
                    <input type="date" name="expiryDate" id="expiryDate" value={ingredient.expiryDate} onChange={handleChange} className="py-2 px-3 mt-1 block w-full shadow-sm sm:text-sm focus:ring-blue-500 focus:border-blue-500 border-gray-300 rounded-md" />
                </div>
            )}
            <div className="sm:col-span-3">
                <label htmlFor="shelfLifeInHours" className="block text-sm font-medium text-gray-700">Shelf Life (hours)</label>
                <input type="number" name="shelfLifeInHours" id="shelfLifeInHours" value={ingredient.shelfLifeInHours} onChange={handleChange} className="py-2 px-3 mt-1 block w-full shadow-sm sm:text-sm focus:ring-blue-500 focus:border-blue-500 border-gray-300 rounded-md" />
            </div>
            {ingredient.storageLocation === 'refrigerator' && (
                <div className="sm:col-span-3">
                    <label htmlFor="storageTemperature" className="block text-sm font-medium text-gray-700">Storage Temp (°C)</label>
                    <input type="number" name="storageTemperature" id="storageTemperature" value={ingredient.storageTemperature} onChange={handleChange} className="py-2 px-3 mt-1 block w-full shadow-sm sm:text-sm focus:ring-blue-500 focus:border-blue-500 border-gray-300 rounded-md" />
                </div>
            )}
          </div>
        </div>

        <div className="space-y-6 pt-8">
          <div>
            <h3 className="text-lg leading-6 font-medium text-gray-900">Status</h3>
          </div>
          <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-6">
            <div className="sm:col-span-3">
              <label htmlFor="status" className="block text-sm font-medium text-gray-700">Status</label>
              <select id="status" name="status" value={ingredient.status} onChange={handleChange} className="py-2 px-3 mt-1 block w-full shadow-sm sm:text-sm focus:ring-blue-500 focus:border-blue-500 border-gray-300 rounded-md">
                {STATUSES.map(status => <option key={status} value={status}>{status}</option>)}
              </select>
            </div>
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
                <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg shadow-md transition duration-300">
                    {initialData ? 'Save Changes' : 'Save'}
                </button>
            </div>
        </div>
      </div>
    </form>
  );
}
