'use client'

import { useState, useEffect, ChangeEvent, FormEvent } from 'react';
import { Recipe, RecipeDifficulty, RecipeStatus, RecipeIngredient, Step, Subsystem, Unit, Ingredient } from '../lib/types';
import { getIngredients } from '../lib/ingredients';
import TextInput from './TextInput';
import Dropdown from './Dropdown';

const DIFFICULTIES: RecipeDifficulty[] = ["Easy", "Medium", "Hard"];
const CUISINE_TYPES: string[] = ["Italian", "Mexican", "Indian", "Chinese", "Japanese", "French", "Thai", "Spanish", "Greek", "American", "Other"];
const STATUSES: RecipeStatus[] = ["draft", "bot_validated", "taste_tested", "approved", "archived", "deleted"];
const SUBSYSTEMS: Subsystem[] = ["Refrigerator", "Steamer", "Stirrer", "Ghee Dispenser", "Toppings", "Peristaltic", "Blender", "Garnishing", "Gantry", "Heater"];
const UNITS: Unit[] = ["g", "ml"];

const difficultyOptions = DIFFICULTIES.map(d => ({ value: d, label: d }));
const cuisineTypeOptions = CUISINE_TYPES.map(c => ({ value: c, label: c }));
const subsystemOptions = SUBSYSTEMS.map(s => ({ value: s, label: s }));
const unitOptions = UNITS.map(u => ({ value: u, label: u }));

interface RecipeFormProps {
  onSave: (recipe: Omit<Recipe, 'id' | 'createdAt' | 'updatedAt' | 'totalTime'>) => void;
  initialData?: Partial<Recipe> | null;
  onDelete?: () => void;
}

const newRecipe: Omit<Recipe, 'id' | 'createdAt' | 'updatedAt' | 'totalTime'> = {
  title: '',
  description: '',
  cuisineType: 'Other',
  difficulty: 'Easy',
  servings: 1,
  ingredients: [],
  steps: [],
  prepTime: 0,
  cookTime: 0,
  status: 'draft',
};

export default function RecipeForm({ onSave, initialData, onDelete }: RecipeFormProps) {
  const [recipe, setRecipe] = useState<Omit<Recipe, 'id' | 'createdAt' | 'updatedAt' | 'totalTime'>
  >({ ...newRecipe, ...(initialData || {}) });
  const [allIngredients, setAllIngredients] = useState<Ingredient[]>([]);
  const [activeSection, setActiveSection] = useState('general');

  useEffect(() => {
    const fetchIngredients = async () => {
      const ingredients = await getIngredients();
      setAllIngredients(ingredients);
    };
    fetchIngredients();
  }, []);

  useEffect(() => {
    setRecipe({ ...newRecipe, ...(initialData || {}) });
  }, [initialData]);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    const type = e.target.getAttribute('type');
    setRecipe({ ...recipe, [name]: type === 'number' ? parseFloat(value) : value });
  };

  const handleSelectChange = (name: string, value: any) => {
    setRecipe({ ...recipe, [name]: value });
  };

  const handleIngredientChange = (index: number, field: keyof RecipeIngredient, value: any) => {
    const newIngredients = [...recipe.ingredients];
    newIngredients[index] = { ...newIngredients[index], [field]: value };
    setRecipe({ ...recipe, ingredients: newIngredients });
  };

  const addIngredient = () => {
    const newIngredient: RecipeIngredient = { ingredientId: '', name: '', quantity: 0, unit: 'g', preheatRequired: false };
    setRecipe({ ...recipe, ingredients: [...recipe.ingredients, newIngredient] });
  };

  const removeIngredient = (index: number) => {
    const newIngredients = recipe.ingredients.filter((_, i) => i !== index);
    setRecipe({ ...recipe, ingredients: newIngredients });
  };

  const handleStepChange = (index: number, field: keyof Step, value: any) => {
    const newSteps = [...recipe.steps];
    newSteps[index] = { ...newSteps[index], [field]: value };
    setRecipe({ ...recipe, steps: newSteps });
  };

  const addStep = () => {
    const newStep: Step = { stepNumber: recipe.steps.length + 1, instruction: '', duration: 0 };
    setRecipe({ ...recipe, steps: [...recipe.steps, newStep] });
  };

  const removeStep = (index: number) => {
    const newSteps = recipe.steps.filter((_, i) => i !== index);
    setRecipe({ ...recipe, steps: newSteps });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSave(recipe);
  };
  
  const renderSection = () => {
    switch (activeSection) {
      case 'general':
        return (
            <div className="space-y-6 pt-8">
                <div>
                    <h3 className="text-lg leading-6 font-medium text-gray-900">General Information</h3>
                    <p className="mt-1 text-sm text-gray-500">Basic details about the recipe.</p>
                </div>
                <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-6">
                    <div className="sm:col-span-6">
                        <TextInput label="Title" name="title" value={recipe.title} onChange={handleChange} required />
                    </div>
                    <div className="sm:col-span-6">
                        <TextInput label="Description" name="description" value={recipe.description} onChange={handleChange} textarea rows={3} />
                    </div>
                    <div className="sm:col-span-3">
                        <Dropdown label="Cuisine Type" name="cuisineType" options={cuisineTypeOptions} value={recipe.cuisineType} onChange={handleSelectChange} />
                    </div>
                    <div className="sm:col-span-3">
                        <Dropdown label="Difficulty" name="difficulty" options={difficultyOptions} value={recipe.difficulty} onChange={handleSelectChange} />
                    </div>
                    <div className="sm:col-span-3">
                        <TextInput label="Servings" name="servings" type="number" value={recipe.servings} onChange={handleChange} required />
                    </div>
                </div>
            </div>
        );
      case 'ingredients':
        return (
            <div className="space-y-6 pt-8">
                <div>
                    <h3 className="text-lg leading-6 font-medium text-gray-900">Ingredients</h3>
                    <p className="mt-1 text-sm text-gray-500">List the ingredients required for this recipe.</p>
                </div>
                {recipe.ingredients.map((ing, index) => (
                    <div key={index} className="p-4 border rounded-lg space-y-4">
                        <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-12">
                            <div className="sm:col-span-4">
                                <Dropdown label="Ingredient" name={`ingredients.${index}.ingredientId`} options={allIngredients.map(i => ({ value: i.id, label: i.name }))} value={ing.ingredientId} onChange={(name, value) => handleIngredientChange(index, 'ingredientId', value)} />
                            </div>
                            <div className="sm:col-span-2">
                                <TextInput label="Quantity" name={`ingredients.${index}.quantity`} type="number" value={ing.quantity} onChange={(e) => handleIngredientChange(index, 'quantity', parseFloat(e.target.value))} required />
                            </div>
                            <div className="sm:col-span-2">
                                <Dropdown label="Unit" name={`ingredients.${index}.unit`} options={unitOptions} value={ing.unit} onChange={(name, value) => handleIngredientChange(index, 'unit', value)} />
                            </div>
                            <div className="sm:col-span-4">
                                <Dropdown label="Subsystem" name={`ingredients.${index}.subsystem`} options={subsystemOptions} value={ing.subsystem || ''} onChange={(name, value) => handleIngredientChange(index, 'subsystem', value)} />
                            </div>
                            <div className="sm:col-span-12 flex items-center">
                                <input type="checkbox" checked={ing.preheatRequired || false} onChange={(e) => handleIngredientChange(index, 'preheatRequired', e.target.checked)} className="h-4 w-4 text-green-600 border-gray-300 rounded focus:ring-green-500" />
                                <label className="ml-2 text-sm text-gray-900">Preheat Required</label>
                            </div>
                        </div>
                        <button type="button" onClick={() => removeIngredient(index)} className="text-red-500 hover:text-red-700">Remove</button>
                    </div>
                ))}
                <button type="button" onClick={addIngredient} className="mt-4 bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold py-2 px-4 rounded-lg">Add Ingredient</button>
            </div>
        );
      case 'steps':
        return (
            <div className="space-y-6 pt-8">
                <div>
                    <h3 className="text-lg leading-6 font-medium text-gray-900">Steps</h3>
                    <p className="mt-1 text-sm text-gray-500">Provide the instructions for making the recipe.</p>
                </div>
                {recipe.steps.map((step, index) => (
                    <div key={index} className="p-4 border rounded-lg space-y-4">
                        <p className="text-lg font-semibold">Step {step.stepNumber}</p>
                         <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-6">
                            <div className="sm:col-span-6">
                                <TextInput label="Instruction" name={`steps.${index}.instruction`} value={step.instruction} onChange={(e) => handleStepChange(index, 'instruction', e.target.value)} required textarea rows={3} />
                            </div>
                             <div className="sm:col-span-3">
                                <Dropdown label="Subsystem" name={`steps.${index}.subsystem`} options={subsystemOptions} value={step.subsystem || ''} onChange={(name, value) => handleStepChange(index, 'subsystem', value)} />
                            </div>
                            <div className="sm:col-span-3">
                                <TextInput label="Duration (seconds)" name={`steps.${index}.duration`} type="number" value={step.duration} onChange={(e) => handleStepChange(index, 'duration', parseFloat(e.target.value))} required />
                            </div>
                            <div className="sm:col-span-3">
                                <TextInput label="Temperature (°C)" name={`steps.${index}.temperature`} type="number" value={step.temperature || ''} onChange={(e) => handleStepChange(index, 'temperature', parseFloat(e.target.value))} />
                            </div>
                        </div>
                        <button type="button" onClick={() => removeStep(index)} className="text-red-500 hover:text-red-700">Remove</button>
                    </div>
                ))}
                <button type="button" onClick={addStep} className="mt-4 bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold py-2 px-4 rounded-lg">Add Step</button>
            </div>
        );
      case 'timing':
        return (
            <div className="space-y-6 pt-8">
                <div>
                    <h3 className="text-lg leading-6 font-medium text-gray-900">Timing</h3>
                    <p className="mt-1 text-sm text-gray-500">Specify the prep and cook times.</p>
                </div>
                <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-6">
                    <div className="sm:col-span-3">
                        <TextInput label="Prep Time (minutes)" name="prepTime" type="number" value={recipe.prepTime} onChange={handleChange} required />
                    </div>
                    <div className="sm:col-span-3">
                        <TextInput label="Cook Time (minutes)" name="cookTime" type="number" value={recipe.cookTime} onChange={handleChange} required />
                    </div>
                </div>
            </div>
        );
      case 'status':
        return (
            <div className="space-y-6 pt-8">
                <div>
                    <h3 className="text-lg leading-6 font-medium text-gray-900">Status</h3>
                    <p className="mt-1 text-sm text-gray-500">Set the current status of the recipe.</p>
                </div>
                <div className="flex flex-wrap gap-4">
                    {STATUSES.map(status => (
                        <button
                        key={status}
                        type="button"
                        onClick={() => setRecipe({ ...recipe, status })}
                        className={`py-2 px-4 rounded-lg font-semibold transition-all duration-200 ${recipe.status === status ? 'bg-green-600 text-white shadow-md' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}>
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
            <button type="button" onClick={() => setActiveSection('ingredients')} className={`${activeSection === 'ingredients' ? 'border-green-500 text-green-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}>Ingredients</button>
            <button type="button" onClick={() => setActiveSection('steps')} className={`${activeSection === 'steps' ? 'border-green-500 text-green-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}>Steps</button>
            <button type="button" onClick={() => setActiveSection('timing')} className={`${activeSection === 'timing' ? 'border-green-500 text-green-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}>Timing</button>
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
                <button type="submit" className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg shadow-md transition duration-300">
                {initialData ? 'Save Changes' : 'Save'}
                </button>
            </div>
        </div>
      </div>
    </form>
  );
}
