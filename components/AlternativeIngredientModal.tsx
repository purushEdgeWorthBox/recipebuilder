'use client';

import { useState, useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { Ingredient, AlternativeIngredient } from '../lib/types';
import { getIngredients } from '../lib/ingredients';
import TextInput from './TextInput';
import SearchableDropdown from './SearchableDropdown';

interface AlternativeIngredientModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (alternative: AlternativeIngredient) => void;
  existingAlternatives: AlternativeIngredient[];
}

export default function AlternativeIngredientModal({ isOpen, onClose, onSave, existingAlternatives }: AlternativeIngredientModalProps) {
  const [allIngredients, setAllIngredients] = useState<Ingredient[]>([]);
  const [selectedIngredient, setSelectedIngredient] = useState<Ingredient | null>(null);
  const [quantityAdjustment, setQuantityAdjustment] = useState(1);
  const [notes, setNotes] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      getIngredients().then(setAllIngredients);
    }
  }, [isOpen]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
        onClose();
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [onClose]);

  if (!isOpen) return null;

  const handleSave = () => {
    if (selectedIngredient) {
      onSave({
        ingredientId: selectedIngredient.id,
        name: selectedIngredient.name,
        quantityAdjustment,
        notes,
      });
      onClose();
    }
  };

  const filteredIngredients = allIngredients.filter(ingredient => 
    !existingAlternatives.some(alt => alt.ingredientId === ingredient.id) &&
    ingredient.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex justify-center items-center z-50">
      <div ref={modalRef} className="bg-white rounded-lg p-8 max-w-lg w-full">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Add Alternative Ingredient</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X size={24} />
          </button>
        </div>

        <div className="space-y-4">
            <SearchableDropdown
                label="Search Ingredient"
                placeholder="Start typing to search..."
                items={filteredIngredients.map(i => ({ value: i.id, label: i.name }))}
                onSelect={(id) => {
                    const foundIngredient = allIngredients.find(i => i.id === id);
                    setSelectedIngredient(foundIngredient || null);
                }}
            />

          {selectedIngredient && (
            <div>
                <p className="mb-4">Selected: <strong>{selectedIngredient.name}</strong></p>
                <TextInput
                    label="Quantity Adjustment (e.g., 1.2 for 20% more)"
                    type="number"
                    name="quantityAdjustment"
                    value={quantityAdjustment}
                    onChange={(e) => setQuantityAdjustment(parseFloat(e.target.value))}
                    step={0.1}
                    min={0}
                    max={5}
                />
                <TextInput
                    label="Notes"
                    name="notes"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    textarea
                    rows={3}
                />
            </div>
          )}
        </div>

        <div className="mt-8 flex justify-end gap-4">
          <button onClick={onClose} className="px-4 py-2 rounded-lg text-gray-600 bg-gray-100 hover:bg-gray-200">
            Cancel
          </button>
          <button onClick={handleSave} disabled={!selectedIngredient} className="px-4 py-2 rounded-lg bg-green-600 text-white hover:bg-green-700 disabled:opacity-50">
            Add Alternative
          </button>
        </div>
      </div>
    </div>
  );
}
