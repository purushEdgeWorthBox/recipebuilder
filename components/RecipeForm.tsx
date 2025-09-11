'use client'

import { useState, useEffect } from 'react';

export default function RecipeForm({ onSave, initialData, onDelete }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [cuisineType, setCuisineType] = useState('');
  const [difficulty, setDifficulty] = useState('Easy');
  const [prepTime, setPrepTime] = useState('');
  const [cookTime, setCookTime] = useState('');
  const [servings, setServings] = useState('');
  const [ingredients, setIngredients] = useState([{ name: '', quantity: '', source: '' }]);
  const [steps, setSteps] = useState([{ stepNumber: 1, instruction: '', action: '', duration: '', temperature: '', notes: '' }]);
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title || '');
      setDescription(initialData.description || '');
      setCuisineType(initialData.cuisineType || '');
      setDifficulty(initialData.difficulty || 'Easy');
      setPrepTime(initialData.prepTime || '');
      setCookTime(initialData.cookTime || '');
      setServings(initialData.servings || '');
      setIngredients(initialData.ingredients && initialData.ingredients.length > 0 ? initialData.ingredients : [{ name: '', quantity: '', source: '' }]);
      setSteps(initialData.steps && initialData.steps.length > 0 ? initialData.steps : [{ stepNumber: 1, instruction: '', action: '', duration: '', temperature: '', notes: '' }]);
      setNotes(initialData.notes || '');
    }
  }, [initialData]);

  const handleIngredientChange = (index, event) => {
    const values = [...ingredients];
    values[index][event.target.name] = event.target.value;
    setIngredients(values);
  };

  const addIngredient = () => {
    setIngredients([...ingredients, { name: '', quantity: '', source: '' }]);
  };

  const removeIngredient = (index) => {
    const values = [...ingredients];
    values.splice(index, 1);
    setIngredients(values);
  };

  const handleStepChange = (index, event) => {
    const values = [...steps];
    values[index][event.target.name] = event.target.value;
    setSteps(values);
  };

  const addStep = () => {
    setSteps([...steps, { stepNumber: steps.length + 1, instruction: '', action: '', duration: '', temperature: '', notes: '' }]);
  };

  const removeStep = (index) => {
    const values = [...steps];
    values.splice(index, 1);
    setSteps(values.map((step, i) => ({ ...step, stepNumber: i + 1 })));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const recipeData = { title, description, cuisineType, difficulty, prepTime, cookTime, servings, ingredients, steps, notes };
    onSave(recipeData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 divide-y divide-gray-200">
      <div className="space-y-6 pt-8">
        <div>
          <h3 className="text-lg leading-6 font-medium text-gray-900">General Information</h3>
          <p className="mt-1 text-sm text-gray-500">Provide some basic details about the recipe.</p>
        </div>
        <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-6">
          <div className="sm:col-span-6">
            <label htmlFor="title" className="block text-sm font-medium text-gray-700">Title</label>
            <input type="text" name="title" id="title" value={title} onChange={(e) => setTitle(e.target.value)} required className="mt-1 block w-full shadow-sm sm:text-sm focus:ring-green-500 focus:border-green-500 border-gray-300 rounded-md" />
          </div>
          <div className="sm:col-span-6">
            <label htmlFor="description" className="block text-sm font-medium text-gray-700">Description</label>
            <textarea name="description" id="description" value={description} onChange={(e) => setDescription(e.target.value)} rows={3} className="mt-1 block w-full shadow-sm sm:text-sm focus:ring-green-500 focus:border-green-500 border-gray-300 rounded-md" />
          </div>
          <div className="sm:col-span-3">
            <label htmlFor="cuisineType" className="block text-sm font-medium text-gray-700">Cuisine Type</label>
            <input type="text" name="cuisineType" id="cuisineType" value={cuisineType} onChange={(e) => setCuisineType(e.target.value)} className="mt-1 block w-full shadow-sm sm:text-sm focus:ring-green-500 focus:border-green-500 border-gray-300 rounded-md" />
          </div>
          <div className="sm:col-span-3">
            <label htmlFor="difficulty" className="block text-sm font-medium text-gray-700">Difficulty</label>
            <select id="difficulty" name="difficulty" value={difficulty} onChange={(e) => setDifficulty(e.target.value)} className="mt-1 block w-full shadow-sm sm:text-sm focus:ring-green-500 focus:border-green-500 border-gray-300 rounded-md">
              <option>Easy</option>
              <option>Medium</option>
              <option>Hard</option>
            </select>
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="prepTime" className="block text-sm font-medium text-gray-700">Prep Time (mins)</label>
            <input type="number" name="prepTime" id="prepTime" value={prepTime} onChange={(e) => setPrepTime(e.target.value)} className="mt-1 block w-full shadow-sm sm:text-sm focus:ring-green-500 focus:border-green-500 border-gray-300 rounded-md" />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="cookTime" className="block text-sm font-medium text-gray-700">Cook Time (mins)</label>
            <input type="number" name="cookTime" id="cookTime" value={cookTime} onChange={(e) => setCookTime(e.target.value)} className="mt-1 block w-full shadow-sm sm:text-sm focus:ring-green-500 focus:border-green-500 border-gray-300 rounded-md" />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="servings" className="block text-sm font-medium text-gray-700">Servings</label>
            <input type="number" name="servings" id="servings" value={servings} onChange={(e) => setServings(e.target.value)} className="mt-1 block w-full shadow-sm sm:text-sm focus:ring-green-500 focus:border-green-500 border-gray-300 rounded-md" />
          </div>
        </div>
      </div>

      <div className="pt-8">
        <div>
          <h3 className="text-lg leading-6 font-medium text-gray-900">Ingredients</h3>
          <p className="mt-1 text-sm text-gray-500">List all the ingredients needed for this recipe.</p>
        </div>
        <div className="mt-6 space-y-4">
          {ingredients.map((ingredient, index) => (
            <div key={index} className="flex items-center space-x-4">
              <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-6 w-full">
                <div className="sm:col-span-2">
                  <label htmlFor={`ingredient-name-${index}`} className="block text-sm font-medium text-gray-700">Name</label>
                  <input type="text" name="name" id={`ingredient-name-${index}`} value={ingredient.name} onChange={event => handleIngredientChange(index, event)} className="mt-1 block w-full shadow-sm sm:text-sm focus:ring-green-500 focus:border-green-500 border-gray-300 rounded-md" />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor={`ingredient-quantity-${index}`} className="block text-sm font-medium text-gray-700">Quantity</label>
                  <input type="text" name="quantity" id={`ingredient-quantity-${index}`} value={ingredient.quantity} onChange={event => handleIngredientChange(index, event)} className="mt-1 block w-full shadow-sm sm:text-sm focus:ring-green-500 focus:border-green-500 border-gray-300 rounded-md" />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor={`ingredient-source-${index}`} className="block text-sm font-medium text-gray-700">Source</label>
                  <input type="text" name="source" id={`ingredient-source-${index}`} value={ingredient.source} onChange={event => handleIngredientChange(index, event)} className="mt-1 block w-full shadow-sm sm:text-sm focus:ring-green-500 focus:border-green-500 border-gray-300 rounded-md" />
                </div>
              </div>
              <button type="button" onClick={() => removeIngredient(index)} className="mt-6 bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-2 rounded-lg shadow-md transition duration-300">X</button>
            </div>
          ))}
          <button type="button" onClick={() => addIngredient()} className="mt-2 bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-lg shadow-md transition duration-300">Add Ingredient</button>
        </div>
      </div>

      <div className="pt-8">
        <div>
          <h3 className="text-lg leading-6 font-medium text-gray-900">Steps</h3>
          <p className="mt-1 text-sm text-gray-500">Provide a step-by-step guide to making the recipe.</p>
        </div>
        <div className="mt-6 space-y-4">
          {steps.map((step, index) => (
            <div key={index} className="space-y-4 border-t border-gray-200 pt-4">
                <div className="flex items-center justify-between">
                    <h4 className="text-md leading-6 font-medium text-gray-900">Step {step.stepNumber}</h4>
                    <button type="button" onClick={() => removeStep(index)} className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-2 rounded-lg shadow-md transition duration-300">Remove Step</button>
                </div>
                <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-6">
                    <div className="sm:col-span-6">
                        <label htmlFor={`step-instruction-${index}`} className="block text-sm font-medium text-gray-700">Instruction</label>
                        <textarea name="instruction" id={`step-instruction-${index}`} value={step.instruction} onChange={event => handleStepChange(index, event)} rows={3} className="mt-1 block w-full shadow-sm sm:text-sm focus:ring-green-500 focus:border-green-500 border-gray-300 rounded-md" />
                    </div>
                    <div className="sm:col-span-3">
                        <label htmlFor={`step-action-${index}`} className="block text-sm font-medium text-gray-700">Action</label>
                        <input type="text" name="action" id={`step-action-${index}`} value={step.action} onChange={event => handleStepChange(index, event)} className="mt-1 block w-full shadow-sm sm:text-sm focus:ring-green-500 focus:border-green-500 border-gray-300 rounded-md" />
                    </div>
                    <div className="sm:col-span-3">
                        <label htmlFor={`step-duration-${index}`} className="block text-sm font-medium text-gray-700">Duration (secs)</label>
                        <input type="number" name="duration" id={`step-duration-${index}`} value={step.duration} onChange={event => handleStepChange(index, event)} className="mt-1 block w-full shadow-sm sm:text-sm focus:ring-green-500 focus:border-green-500 border-gray-300 rounded-md" />
                    </div>
                    <div className="sm:col-span-3">
                        <label htmlFor={`step-temperature-${index}`} className="block text-sm font-medium text-gray-700">Temperature (°C)</label>
                        <input type="number" name="temperature" id={`step-temperature-${index}`} value={step.temperature} onChange={event => handleStepChange(index, event)} className="mt-1 block w-full shadow-sm sm:text-sm focus:ring-green-500 focus:border-green-500 border-gray-300 rounded-md" />
                    </div>
                    <div className="sm:col-span-6">
                        <label htmlFor={`step-notes-${index}`} className="block text-sm font-medium text-gray-700">Notes</label>
                        <textarea name="notes" id={`step-notes-${index}`} value={step.notes} onChange={event => handleStepChange(index, event)} rows={2} className="mt-1 block w-full shadow-sm sm:text-sm focus:ring-green-500 focus:border-green-500 border-gray-300 rounded-md" />
                    </div>
                </div>
            </div>
          ))}
          <button type="button" onClick={() => addStep()} className="mt-2 bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-lg shadow-md transition duration-300">Add Step</button>
        </div>
      </div>

      <div className="pt-8">
        <div>
          <h3 className="text-lg leading-6 font-medium text-gray-900">Notes</h3>
          <p className="mt-1 text-sm text-gray-500">Add any extra notes or tips.</p>
        </div>
        <div className="mt-6">
          <textarea name="notes" id="notes" value={notes} onChange={(e) => setNotes(e.target.value)} rows={4} className="mt-1 block w-full shadow-sm sm:text-sm focus:ring-green-500 focus:border-green-500 border-gray-300 rounded-md" />
        </div>
      </div>

      <div className="pt-5">
        <div className="flex justify-end items-center">
            {onDelete && (
              <button
                type="button"
                onClick={onDelete}
                className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-lg shadow-md transition duration-300 mr-auto"
              >
                Delete
              </button>
            )}
          <button
            type="submit"
            className="ml-3 inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
          >
            {initialData ? 'Save Changes' : 'Save'}
          </button>
        </div>
      </div>
    </form>
  );
}
