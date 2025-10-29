'use client'

import { useState, useEffect, ChangeEvent, useRef } from 'react';
import { Ingredient } from '../lib/types';
import { getIngredients } from '../lib/ingredients';
import Modal from './Modal';
import IngredientForm from './IngredientForm';
import { createIngredient } from '../lib/ingredients';

interface IngredientSearchProps {
  onSelect: (ingredient: Ingredient) => void;
}

export default function IngredientSearch({ onSelect }: IngredientSearchProps) {
  const [query, setQuery] = useState('');
  const [ingredients, setIngredients] = useState<Ingredient[]>([]);
  const [suggestions, setSuggestions] = useState<Ingredient[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [notFound, setNotFound] = useState<string | null>(null);
  const [showNewIngredientModal, setShowNewIngredientModal] = useState(false);
  const searchContainer = useRef(null);

  useEffect(() => {
    const fetchIngredients = async () => {
      const allIngredients = await getIngredients();
      setIngredients(allIngredients);
    };
    fetchIngredients();
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchContainer.current && !(searchContainer.current as any).contains(event.target)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleQueryChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);

    if (value.length > 0) {
      const filtered = ingredients.filter(i => i.name.toLowerCase().includes(value.toLowerCase()));
      setSuggestions(filtered);
      
      if (filtered.length === 0) {
        const exactMatch = ingredients.find(i => i.name.toLowerCase() === value.toLowerCase());
        if (!exactMatch) {
            setNotFound(value);
        } else {
          setNotFound(null)
        }
      } else {
        setNotFound(null);
      }
      setShowSuggestions(true);
    } else {
      setShowSuggestions(false);
      setNotFound(null);
    }
  };

  const handleSelect = (ingredient: Ingredient) => {
    if (ingredient.status === 'approved') {
      setQuery('');
      setSuggestions([]);
      setShowSuggestions(false);
      onSelect(ingredient);
    }
  };
  
  const handleSaveNewIngredient = async (newIngredientData: Omit<Ingredient, 'id' | 'createdAt' | 'updatedAt'>) => {
    try {
      const newIngredient = await createIngredient(newIngredientData);
      setIngredients([...ingredients, newIngredient]);
      setShowNewIngredientModal(false);
      onSelect(newIngredient); 
    } catch (error) {
      console.error('Error creating ingredient:', error);
      // Handle error (e.g., show a notification)
    }
  };


  return (
    <div ref={searchContainer} className="relative w-full">
      <input
        type="text"
        value={query}
        onChange={handleQueryChange}
        onFocus={() => query && setShowSuggestions(true)}
        placeholder="Search for an ingredient..."
        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-green-500 focus:border-green-500"
      />
      {showSuggestions && (
        <ul className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-y-auto scrollbar-none">
          {suggestions.map(ingredient => (
            <li key={ingredient.id} >
                <button
                    type="button"
                    onClick={() => handleSelect(ingredient)}
                    className={`w-full text-left px-4 py-2  
                        ${ingredient.status !== 'approved' 
                            ? 'text-gray-400 cursor-not-allowed' 
                            : 'text-gray-700 hover:bg-gray-100'}
                    `}
                >
                {ingredient.name}
                {ingredient.status !== 'approved' && <span className="text-xs text-red-500 ml-2">({ingredient.status})</span>}
                </button>
            </li>
          ))}
          {notFound && (
            <li className="px-4 py-2 text-sm text-gray-500">
              ''{notFound}'' not found.
              <button
                type="button"
                onClick={() => setShowNewIngredientModal(true)}
                className="ml-2 text-green-600 hover:text-green-800 font-semibold"
              >
                Create it?
              </button>
            </li>
          )}
        </ul>
      )}
       {showNewIngredientModal && (
        <Modal isOpen={showNewIngredientModal} onClose={() => setShowNewIngredientModal(false)} title="Create New Ingredient">
          <IngredientForm 
            onSave={handleSaveNewIngredient} 
            initialData={{ name: notFound || '' }} 
          />
        </Modal>
      )}
    </div>
  );
}
