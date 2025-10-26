'use client'

import { useState, useEffect, ChangeEvent, FormEvent } from 'react';
import { Recipe, RecipeIngredient, Step, Unit, Subsystem, Ingredient } from '../lib/types';
import { getIngredients, addIngredient as addNewIngredient } from '../lib/ingredients';
import Modal from './Modal';
import IngredientForm from './IngredientForm';
import CustomSelect from './CustomSelect';

const CUISINE_TYPES: string[] = ["Indian", "Italian", "Chinese", "Mexican", "Japanese", "Other"];
const DIFFICULTIES: Recipe['difficulty'][] = ["Easy", "Medium", "Hard"];
const SUBSYSTEMS: Subsystem[] = ["Refrigerator", "Steamer", "Stirrer", "Ghee Dispenser", "Toppings", "Peristaltic", "Blender", "Garnishing", "Cup Dispenser"];
const INGREDIENT_UNITS: Unit[] = ["g", "ml", "pcs", "tbsp", "tsp", "cup"];

interface RecipeFormProps {
  onSave: (recipe: Omit<Recipe, 'id' | 'createdAt' | 'updatedAt'>) => void;
  initialData?: Recipe | null;
  onDelete?: () => void;
}

const defaultStep: Omit<Step, 'stepNumber'> = { instruction: '', duration: 0, temperature: 0, quantity: 0, unit: 'g', notes: '' };

const newRecipe: Omit<Recipe, 'id' | 'createdAt' | 'updatedAt'> = {
  title: '',
  description: '',
  cuisineType: '',
  difficulty: 'Easy',
  prepTime: 0,
  cookTime: 0,
  servings: 1,
  ingredients: [],
  steps: [{ ...defaultStep, stepNumber: 1 }],
  notes: '',
  status: 'draft',
  tags: [],
};

const STEPS = [
  { id: 1, name: 'General Information' },
  { id: 2, name: 'Ingredients' },
  { id: 3, name: 'Steps' },
  { id: 4, name: 'Final Notes' },
];

export default function RecipeForm({ onSave, initialData, onDelete }: RecipeFormProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [recipe, setRecipe] = useState<Omit<Recipe, 'id' | 'createdAt' | 'updatedAt'>>(initialData ? { ...initialData } : { ...newRecipe });
  const [approvedIngredients, setApprovedIngredients] = useState<Ingredient[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredIngredients, setFilteredIngredients] = useState<Ingredient[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (initialData) {
      setRecipe({
        ...initialData,
        tags: initialData.tags || [],
        steps: initialData.steps && initialData.steps.length > 0 ? initialData.steps : [{ ...defaultStep, stepNumber: 1 }],
      });
    }
  }, [initialData]);

  useEffect(() => {
    const fetchIngredients = async () => {
      try {
        setLoading(true);
        const allIngredients = await getIngredients();
        const approved = allIngredients.filter(i => i.status === 'approved');
        setApprovedIngredients(approved);
      } catch (error) {
        console.error('Error fetching ingredients:', error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchIngredients();
  }, []);

  useEffect(() => {
    if (searchTerm) {
      const filtered = approvedIngredients.filter(ingredient =>
        ingredient.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredIngredients(filtered);
    } else {
      setFilteredIngredients([]);
    }
  }, [searchTerm, approvedIngredients]);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setRecipe({ ...recipe, [name]: value });
  };

  const handleSelectChange = (name: string, value: string) => {
    setRecipe({ ...recipe, [name]: value });
  };

  const handleIngredientQuantityChange = (index: number, quantity: number | string) => {
    const values = [...recipe.ingredients];
    values[index] = { 
      ...values[index], 
      quantity: quantity === '' ? 0 : (typeof quantity === 'number' ? quantity : parseInt(quantity) || 0)
    };
    setRecipe({ ...recipe, ingredients: values });
  };

  const addIngredient = (ingredient: Ingredient) => {
    if (recipe.ingredients.some(i => i.ingredientId === ingredient.id)) {
      alert('Ingredient already added.');
      return;
    }
    const newIngredient: RecipeIngredient = {
      ingredientId: ingredient.id,
      name: ingredient.name,
      quantity: 1,
      unit: ingredient.unit,
    };
    setRecipe({ ...recipe, ingredients: [...recipe.ingredients, newIngredient] });
    setSearchTerm('');
  };

  const removeIngredient = (index: number) => {
    const values = [...recipe.ingredients];
    values.splice(index, 1);
    setRecipe({ ...recipe, ingredients: values });
  };

  const handleStepChange = (index: number, event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const values = [...recipe.steps];
    const name = event.target.name as keyof Step;
    const value = event.target.value;
    values[index] = { ...values[index], [name]: value };
    setRecipe({ ...recipe, steps: values });
  };

  const handleStepSelectChange = (index: number, name: string, value: string) => {
    const values = [...recipe.steps];
    values[index] = { ...values[index], [name]: value };
    setRecipe({ ...recipe, steps: values });
  };

  const addStep = () => {
    setRecipe({ ...recipe, steps: [...recipe.steps, { ...defaultStep, stepNumber: recipe.steps.length + 1 }] });
  };

  const removeStep = (index: number) => {
    const values = [...recipe.steps];
    values.splice(index, 1);
    setRecipe({ ...recipe, steps: values.map((step, i) => ({ ...step, stepNumber: i + 1 })) });
  };

  const handleTagsChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target;
    const tags = value.split(',').map(tag => tag.trim());
    setRecipe({ ...recipe, tags });
  };

  const handleNewIngredientSave = async (ingredientData: Omit<Ingredient, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newIngredient = await addNewIngredient(ingredientData);
    addIngredient(newIngredient);
    // Refresh the ingredients list
    const allIngredients = await getIngredients();
    const approved = allIngredients.filter(i => i.status === 'approved');
    setApprovedIngredients(approved);
    setIsModalOpen(false);
  };

  const goToStep = (step: number) => {
    if (step < 1 || step > STEPS.length) return;

    if (step > currentStep) {
      if (currentStep === 1 && (!recipe.title || !recipe.difficulty)) {
        alert('Please provide recipe title.');
        return;
      }
    }

    setCurrentStep(step);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    
    // Convert any empty values to 0 before validation
    const validatedRecipe = {
      ...recipe,
      ingredients: recipe.ingredients.map(ing => ({
        ...ing,
        quantity: ing.quantity || 0
      })),
      steps: recipe.steps.map(step => ({
        ...step,
        duration: step.duration || 0,
        temperature: step.temperature || 0,
        quantity: step.quantity || 0
      }))
    };
  
    if (validatedRecipe.ingredients.length === 0) {
      alert('At least one ingredient is required.');
      return;
    }
    if (validatedRecipe.ingredients.some(i => i.quantity <= 0)) {
      alert('Ingredient quantity must be greater than 0.');
      return;
    }
    if (validatedRecipe.steps.length === 0) {
      alert('At least one step is required.');
      return;
    }
    
    onSave(validatedRecipe);
  };

  return (
    <div>
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Create New Ingredient">
        <IngredientForm onSave={handleNewIngredientSave} initialData={{ name: searchTerm, concentration: 'low', storageLocation: 'refrigerator', shelfLifeInHours: 24, unit: 'g', status: 'draft' }} />
      </Modal>

      <div className="mb-8">
        <nav className="flex items-center justify-center" aria-label="Progress">
          <ol className="flex items-center space-x-5">
            {STEPS.map((step) => (
              <li key={step.name}>
                {currentStep > step.id ? (
                  <a onClick={() => goToStep(step.id)} className="cursor-pointer block w-2.5 h-2.5 bg-green-600 rounded-full hover:bg-green-900">
                    <span className="sr-only">{step.name}</span>
                  </a>
                ) : currentStep === step.id ? (
                  <a onClick={() => goToStep(step.id)} className="cursor-pointer relative flex items-center justify-center" aria-current="step">
                    <span className="absolute w-5 h-5 p-px flex" aria-hidden="true">
                      <span className="w-full h-full rounded-full bg-green-200" />
                    </span>
                    <span className="relative block w-2.5 h-2.5 bg-green-600 rounded-full" aria-hidden="true" />
                    <span className="sr-only">{step.name}</span>
                  </a>
                ) : (
                  <a onClick={() => goToStep(step.id)} className="cursor-pointer block w-2.5 h-2.5 bg-gray-200 rounded-full hover:bg-gray-400">
                    <span className="sr-only">{step.name}</span>
                  </a>
                )}
              </li>
            ))}
          </ol>
        </nav>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8 divide-y divide-gray-200">
        {currentStep === 1 && (
          <div className="space-y-6 pt-8">
            <div>
              <h3 className="text-lg leading-6 font-medium text-gray-900">General Information</h3>
              <p className="mt-1 text-sm text-gray-500">Provide some basic details about the recipe.</p>
            </div>
            <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-6">
              <div className="sm:col-span-6">
                <label htmlFor="title" className="block text-sm font-medium text-gray-700">Title</label>
                <input type="text" name="title" id="title" value={recipe.title} onChange={handleChange} required className="mt-1 block w-full shadow-sm sm:text-sm focus:ring-green-500 focus:border-green-500 border-gray-300 rounded-md py-2 px-3" />
              </div>
              <div className="sm:col-span-6">
                <label htmlFor="description" className="block text-sm font-medium text-gray-700">Description</label>
                <textarea name="description" id="description" value={recipe.description} onChange={handleChange} rows={3} className="mt-1 block w-full shadow-sm sm:text-sm focus:ring-green-500 focus:border-green-500 border-gray-300 rounded-md py-2 px-3" />
              </div>
              <div className="sm:col-span-3">
                <label htmlFor="cuisineType" className="block text-sm font-medium text-gray-700">Cuisine Type</label>
                <CustomSelect
                  options={CUISINE_TYPES}
                  value={recipe.cuisineType}
                  onChange={(value) => handleSelectChange('cuisineType', value)}
                  placeholder="Select..."
                />
              </div>
              <div className="sm:col-span-3">
                <label htmlFor="difficulty" className="block text-sm font-medium text-gray-700">Difficulty</label>
                <CustomSelect
                  options={DIFFICULTIES}
                  value={recipe.difficulty}
                  onChange={(value) => handleSelectChange('difficulty', value)}
                  placeholder="Select..."
                />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="prepTime" className="block text-sm font-medium text-gray-700">Prep Time (mins)</label>
                <input type="number" name="prepTime" id="prepTime" value={recipe.prepTime} onChange={handleChange} required className="py-2 px-3 mt-1 block w-full shadow-sm sm:text-sm focus:ring-green-500 focus:border-green-500 border-gray-300 rounded-md" />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="cookTime" className="block text-sm font-medium text-gray-700">Cook Time (mins)</label>
                <input type="number" name="cookTime" id="cookTime" value={recipe.cookTime} onChange={handleChange} required className="py-2 px-3 mt-1 block w-full shadow-sm sm:text-sm focus:ring-green-500 focus:border-green-500 border-gray-300 rounded-md" />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="servings" className="block text-sm font-medium text-gray-700">Servings</label>
                <input type="number" name="servings" id="servings" value={recipe.servings} onChange={handleChange} className="py-2 px-3 mt-1 block w-full shadow-sm sm:text-sm focus:ring-green-500 focus:border-green-500 border-gray-300 rounded-md" />
              </div>
            </div>
          </div>
        )}

        {currentStep === 2 && (
          <div className="pt-8">
            <div>
              <h3 className="text-lg leading-6 font-medium text-gray-900">Ingredients</h3>
              <p className="mt-1 text-sm text-gray-500">List all the ingredients needed for this recipe.</p>
            </div>
            <div className="mt-6 space-y-4">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search for an ingredient..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="mt-1 block w-full shadow-sm sm:text-sm focus:ring-green-500 focus:border-green-500 border-gray-300 rounded-md py-2 px-3"
                />
                {searchTerm && (
                  <div className="absolute z-10 w-full bg-white border border-gray-300 rounded-md shadow-lg top-full mt-1">
                    {filteredIngredients.length > 0 ? (
                      <ul>
                        {filteredIngredients.map(ingredient => (
                          <li key={ingredient.id} onClick={() => addIngredient(ingredient)} className="p-2 hover:bg-gray-100 cursor-pointer">
                            {ingredient.name}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <div className="p-2">
                        <button
                          type="button"
                          onClick={() => setIsModalOpen(true)}
                          className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded"
                        >
                          + Create "{searchTerm}"
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
              {recipe.ingredients.map((ingredient, index) => (
                <div key={index} className="p-4 border rounded-md shadow-sm">
                  <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-12">
                    <div className="sm:col-span-5">
                      <label className="block text-sm font-medium text-gray-700">Ingredient</label>
                      <p className="mt-1 text-sm text-gray-900">{ingredient.name}</p>
                    </div>
                    <div className="sm:col-span-3">
                      <label className="block text-sm font-medium text-gray-700">Quantity</label>
                      <input
                        type="number"
                        value={ingredient.quantity || ''}
                        onChange={e => handleIngredientQuantityChange(index, e.target.value === '' ? '' : parseInt(e.target.value))}
                        required
                        className="py-2 px-3 mt-1 block w-full shadow-sm sm:text-sm focus:ring-green-500 focus:border-green-500 border-gray-300 rounded-md"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-sm font-medium text-gray-700">Unit</label>
                      <p className="mt-1 text-sm text-gray-900">{ingredient.unit}</p>
                    </div>
                    <div className="sm:col-span-2 flex items-end">
                      <button type="button" onClick={() => removeIngredient(index)} className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-lg shadow-md transition duration-300">Remove</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {currentStep === 3 && (
          <div className="pt-8">
            <div>
              <h3 className="text-lg leading-6 font-medium text-gray-900">Steps</h3>
              <p className="mt-1 text-sm text-gray-500">Provide a step-by-step guide to making the recipe.</p>
            </div>
            <div className="mt-6 space-y-4">
              {recipe.steps.map((step, index) => (
                <div key={index} className="p-4 border rounded-md shadow-sm">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-md leading-6 font-medium text-gray-900">Step {step.stepNumber}</h4>
                    <button type="button" onClick={() => removeStep(index)} className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-lg shadow-md transition duration-300">Remove Step</button>
                  </div>
                  <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-12">
                    <div className="sm:col-span-12">
                      <label className="block text-sm font-medium text-gray-700">Instruction</label>
                      <textarea name="instruction" value={step.instruction} onChange={e => handleStepChange(index, e)} required rows={3} className="py-2 px-3 mt-1 block w-full shadow-sm sm:text-sm focus:ring-green-500 focus:border-green-500 border-gray-300 rounded-md" />
                    </div>
                    <div className="sm:col-span-4">
                      <label className="block text-sm font-medium text-gray-700">Subsystem</label>
                      <CustomSelect
                        options={SUBSYSTEMS}
                        value={step.subsystem || ''}
                        onChange={(value) => handleStepSelectChange(index, 'subsystem', value)}
                        placeholder="Select..."
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-sm font-medium text-gray-700">Duration (s)</label>
                      <input type="number" name="duration" value={step.duration} onChange={e => handleStepChange(index, e)} className="py-2 px-3 mt-1 block w-full shadow-sm sm:text-sm focus:ring-green-500 focus:border-green-500 border-gray-300 rounded-md" />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-sm font-medium text-gray-700">Temp (°C)</label>
                      <input type="number" name="temperature" value={step.temperature} onChange={e => handleStepChange(index, e)} className="py-2 px-3 mt-1 block w-full shadow-sm sm:text-sm focus:ring-green-500 focus:border-green-500 border-gray-300 rounded-md" />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-sm font-medium text-gray-700">Quantity</label>
                      <input type="number" name="quantity" value={step.quantity} onChange={e => handleStepChange(index, e)} className="py-2 px-3 mt-1 block w-full shadow-sm sm:text-sm focus:ring-green-500 focus:border-green-500 border-gray-300 rounded-md" />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-sm font-medium text-gray-700">Unit</label>
                      <CustomSelect
                        options={INGREDIENT_UNITS}
                        value={step.unit!}
                        onChange={(value) => handleStepSelectChange(index, 'unit', value)}
                        placeholder="Select..."
                      />
                    </div>
                    <div className="sm:col-span-12">
                      <label className="block text-sm font-medium text-gray-700">Notes</label>
                      <textarea name="notes" value={step.notes} onChange={e => handleStepChange(index, e)} rows={2} className="py-2 px-3 mt-1 block w-full shadow-sm sm:text-sm focus:ring-green-500 focus:border-green-500 border-gray-300 rounded-md" />
                    </div>
                  </div>
                </div>
              ))}
              <button type="button" onClick={addStep} className="mt-2 bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded-lg shadow-md transition duration-300">Add Step</button>
            </div>
          </div>
        )}

        {currentStep === 4 && (
          <div className="pt-8">
            <div>
              <h3 className="text-lg leading-6 font-medium text-gray-900">Final Notes</h3>
              <p className="mt-1 text-sm text-gray-500">Add any extra context, serving instructions, or tips.</p>
            </div>
            <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-6">
              <div className="sm:col-span-6">
                <label htmlFor="notes" className="block text-sm font-medium text-gray-700">Recipe Notes</label>
                <textarea name="notes" id="notes" value={recipe.notes} onChange={handleChange} rows={4} className="py-2 px-3 mt-1 block w-full shadow-sm sm:text-sm focus:ring-green-500 focus:border-green-500 border-gray-300 rounded-md" />
              </div>
              <div className="sm:col-span-6">
                <label htmlFor="tags" className="block text-sm font-medium text-gray-700">Tags (comma-separated)</label>
                <input type="text" name="tags" id="tags" value={recipe.tags?.join(', ')} onChange={handleTagsChange} className="py-2 px-3 mt-1 block w-full shadow-sm sm:text-sm focus:ring-green-500 focus:border-green-500 border-gray-300 rounded-md" />
              </div>
            </div>
          </div>
        )}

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
              {currentStep > 1 && (
                <button type="button" onClick={() => goToStep(currentStep - 1)} className="mr-2 bg-gray-500 hover:bg-gray-600 text-white font-bold py-2 px-4 rounded-lg shadow-md transition duration-300">
                  Previous
                </button>
              )}
              {currentStep < 4 ? (
                <button key="next" type="button" onClick={() => goToStep(currentStep + 1)} className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg shadow-md transition duration-300">
                  Next
                </button>
              ) : (
                <button key="save" type="submit" className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg shadow-md transition duration-300">
                  {initialData ? 'Save Changes' : 'Save'}
                </button>
              )}
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
