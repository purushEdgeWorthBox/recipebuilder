'use client';

import { useState, useEffect, ChangeEvent, FormEvent } from 'react';
import { Recipe, RecipeDifficulty, RecipeStatus, RecipeIngredient, Step, Subsystem, Unit, Ingredient, AlternativeIngredient } from '../lib/types';
import TextInput from './TextInput';
import Dropdown from './Dropdown';
import IngredientSearch from './IngredientSearch';
import AlternativeIngredientModal from './AlternativeIngredientModal';
import { X } from 'lucide-react';

const DIFFICULTIES: RecipeDifficulty[] = ["Easy", "Medium", "Hard"];
const CUISINE_TYPES: string[] = ["Italian", "Mexican", "Indian", "Chinese", "Japanese", "French", "Thai", "Spanish", "Greek", "American", "Other"];
const STATUSES: RecipeStatus[] = ["draft", "bot_validated", "taste_tested", "approved", "archived", "deleted"];
const SUBSYSTEMS: Subsystem[] = ["Refrigerator", "Steamer", "Stirrer", "Ghee Dispenser", "Toppings", "Peristaltic", "Blender", "Garnishing", "Gantry", "Heater"];
const UNITS: Unit[] = ["g", "ml"];

const difficultyOptions = DIFFICULTIES.map(d => ({ value: d, label: d }));
const cuisineTypeOptions = CUISINE_TYPES.map(c => ({ value: c, label: c }));
const subsystemOptions = SUBSYSTEMS.map(s => ({ value: s, label: s }));
const unitOptions = UNITS.map(u => ({ value: u, label: u }));

const SECTIONS = ['general', 'ingredients', 'steps', 'timing', 'status'];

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
  const [activeSection, setActiveSection] = useState(SECTIONS[0]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedIngredientIndex, setSelectedIngredientIndex] = useState<number | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});


  useEffect(() => {
    setRecipe({ ...newRecipe, ...(initialData || {}) });
  }, [initialData]);

  const validateSection = (section: string): Record<string, string> => {
    const newErrors: Record<string, string> = {};
    switch (section) {
      case 'general':
        if (!recipe.title) newErrors.title = 'Title is required';
        if (recipe.servings <= 0) newErrors.servings = 'Servings must be greater than 0';
        break;
      case 'ingredients':
        if (recipe.ingredients.length === 0) newErrors.ingredients = 'At least one ingredient is required';
        recipe.ingredients.forEach((ing, index) => {
          if (ing.quantity <= 0) newErrors[`ingredient_${index}_quantity`] = 'Quantity must be greater than 0';
        });
        break;
      case 'steps':
        if (recipe.steps.length === 0) newErrors.steps = 'At least one step is required';
        recipe.steps.forEach((step, index) => {
          if (!step.instruction) newErrors[`step_${index}_instruction`] = 'Instruction is required';
          if (step.duration <= 0) newErrors[`step_${index}_duration`] = 'Duration must be greater than 0';
        });
        break;
      case 'timing':
        if (recipe.prepTime <= 0) newErrors.prepTime = 'Prep time must be greater than 0';
        if (recipe.cookTime <= 0) newErrors.cookTime = 'Cook time must be greater than 0';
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
    setRecipe({ ...recipe, [name]: type === 'number' ? parseFloat(value) : value });
  };

  const handleSelectChange = (name: string, value: any) => {
    setErrors({});
    setRecipe({ ...recipe, [name]: value });
  };

  const handleIngredientChange = (index: number, field: keyof RecipeIngredient, value: any) => {
    setErrors({});
    const newIngredients = [...recipe.ingredients];
    newIngredients[index] = { ...newIngredients[index], [field]: value };
    setRecipe({ ...recipe, ingredients: newIngredients });
  };

  const addIngredient = (ingredient: Ingredient) => {
    const newRecipeIngredient: RecipeIngredient = { ingredientId: ingredient.id, name: ingredient.name, quantity: 0, unit: 'g', preheatRequired: false, alternatives: [] };
    setRecipe({ ...recipe, ingredients: [...recipe.ingredients, newRecipeIngredient] });
  };

  const removeIngredient = (index: number) => {
    const newIngredients = recipe.ingredients.filter((_, i) => i !== index);
    setRecipe({ ...recipe, ingredients: newIngredients });
  };

  const handleStepChange = (index: number, field: keyof Step, value: any) => {
    setErrors({});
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
  
  const openModal = (index: number) => {
    setSelectedIngredientIndex(index);
    setIsModalOpen(true);
  };

  const handleSaveAlternative = (alternative: AlternativeIngredient) => {
    if (selectedIngredientIndex !== null) {
      const newIngredients = [...recipe.ingredients];
      const ingredient = newIngredients[selectedIngredientIndex];
      if (!ingredient.alternatives) {
        ingredient.alternatives = [];
      }
      ingredient.alternatives.push(alternative);
      setRecipe({ ...recipe, ingredients: newIngredients });
    }
    setIsModalOpen(false);
  };

  const removeAlternative = (ingredientIndex: number, alternativeIndex: number) => {
    const newIngredients = [...recipe.ingredients];
    const ingredient = newIngredients[ingredientIndex];
    if (ingredient.alternatives) {
      ingredient.alternatives.splice(alternativeIndex, 1);
      setRecipe({ ...recipe, ingredients: newIngredients });
    }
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
                        <TextInput label="Title" name="title" value={recipe.title} onChange={handleChange} required error={errors.title} />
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
                        <TextInput label="Servings" name="servings" type="number" value={recipe.servings} onChange={handleChange} required min={1} max={100} step={1} error={errors.servings} />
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
                    {errors.ingredients && <p className="mt-2 text-sm text-red-600">{errors.ingredients}</p>}
                </div>
				<IngredientSearch onSelect={addIngredient} />

                {recipe.ingredients.map((ing, index) => (
                    <div key={index} className="p-4 border rounded-lg space-y-4">
                        <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-12">
                            <div className="sm:col-span-4">
								<p className='font-bold'>{ing.name}</p>
                            </div>
                            <div className="sm:col-span-2">
                                <TextInput label="Quantity" name={`ingredients.${index}.quantity`} type="number" value={ing.quantity} onChange={(e) => handleIngredientChange(index, 'quantity', parseFloat(e.target.value))} required min={0} step={0.1} error={errors[`ingredient_${index}_quantity`]} />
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
                        <div className="pl-4 mt-4 space-y-2">
                          {ing.alternatives?.map((alt, altIndex) => (
                              <div key={altIndex} className="flex items-center justify-between p-2 bg-gray-50 rounded-md">
                                  <p className="text-sm"><strong>Alt:</strong> {alt.name} (x{alt.quantityAdjustment})</p>
                                  <button type="button" onClick={() => removeAlternative(index, altIndex)} className="text-red-500 hover:text-red-700 text-xs cursor-pointer"><X size={24}/></button>
                              </div>
                          ))}
                        </div>
						<div className="flex justify-between items-center">
							<button type="button" onClick={() => openModal(index)} className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold py-2 px-4 rounded-lg">+ Add Alternative</button>
							<button type="button" onClick={() => removeIngredient(index)} className="text-red-500 hover:text-red-700">Remove</button>
						</div>
                    </div>
                ))}
                 {isModalOpen && (
                  <AlternativeIngredientModal
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    onSave={handleSaveAlternative}
                    existingAlternatives={[
                        ...(recipe.ingredients[selectedIngredientIndex!]?.alternatives || []),
                        { 
                            ingredientId: recipe.ingredients[selectedIngredientIndex!].ingredientId, 
                            name: recipe.ingredients[selectedIngredientIndex!].name,
                            quantityAdjustment: 1, 
                        },
                    ]}
                  />
                )}
            </div>
        );
      case 'steps':
        return (
            <div className="space-y-6 pt-8">
                <div>
                    <h3 className="text-lg leading-6 font-medium text-gray-900">Steps</h3>
                    <p className="mt-1 text-sm text-gray-500">Provide the instructions for making the recipe.</p>
                    {errors.steps && <p className="mt-2 text-sm text-red-600">{errors.steps}</p>}
                </div>
                {recipe.steps.map((step, index) => (
                    <div key={index} className="p-4 border rounded-lg space-y-4">
                        <p className="text-lg font-semibold">Step {step.stepNumber}</p>
                         <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-6">
                            <div className="sm:col-span-6">
                                <TextInput label="Instruction" name={`steps.${index}.instruction`} value={step.instruction} onChange={(e) => handleStepChange(index, 'instruction', e.target.value)} required textarea rows={3} error={errors[`step_${index}_instruction`]} />
                            </div>
                             <div className="sm:col-span-3">
                                <Dropdown label="Subsystem" name={`steps.${index}.subsystem`} options={subsystemOptions} value={step.subsystem || ''} onChange={(name, value) => handleStepChange(index, 'subsystem', value)} />
                            </div>
                            <div className="sm:col-span-3">
                                <TextInput label="Duration (seconds)" name={`steps.${index}.duration`} type="number" value={step.duration} onChange={(e) => handleStepChange(index, 'duration', parseFloat(e.target.value))} required min={0} step={1} error={errors[`step_${index}_duration`]} />
                            </div>
                            <div className="sm:col-span-3">
                                <TextInput label="Temperature (°C)" name={`steps.${index}.temperature`} type="number" value={step.temperature || ''} onChange={(e) => handleStepChange(index, 'temperature', parseFloat(e.target.value))} min={0} max={250} step={5} />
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
                        <TextInput label="Prep Time (minutes)" name="prepTime" type="number" value={recipe.prepTime} onChange={handleChange} required min={0} step={1} error={errors.prepTime} />
                    </div>
                    <div className="sm:col-span-3">
                        <TextInput label="Cook Time (minutes)" name="cookTime" type="number" value={recipe.cookTime} onChange={handleChange} required min={0} step={1} error={errors.cookTime} />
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
                        onClick={() => {
                            setErrors({});
                            setRecipe({ ...recipe, status });
                        }}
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
