
import { Recipe } from './types';
import { v4 as uuidv4 } from 'uuid';

let recipes: Recipe[] = [
  {
    id: 'c22984ba-795d-4ddd-b294-b661e40c4976',
    title: 'Test Recipe',
    description: 'this is the main description of the recipe.',
    cuisineType: 'Indian',
    difficulty: 'Easy',
    prepTime: 5,
    cookTime: 10,
    servings: 1,
    ingredients: [
      { name: 'Paneer', quantity: 200, unit: 'g', source: 'Refrigerator', notes: 'Cubed' },
      { name: 'Spinach', quantity: 500, unit: 'g', source: 'Refrigerator', notes: 'Fresh' },
      { name: 'Onion', quantity: 1, unit: 'piece', source: 'Other', notes: 'Finely chopped' },
      { name: 'Tomatoes', quantity: 2, unit: 'piece', source: 'Other', notes: 'Pureed' },
      { name: 'Garam Masala', quantity: 10, unit: 'g', source: 'Other', notes: 'Brand of your choice' },
      { name: 'Fresh Cream', quantity: 20, unit: 'ml', source: 'Garnishing', notes: 'For garnish' }
    ],
    steps: [
      { stepNumber: 1, instruction: 'Blanch the spinach and then puree it.', subsystem: 'Blender', duration: 180, temperature: 100, quantity: 500, unit: 'g', notes: 'Be careful with hot water' },
      { stepNumber: 2, instruction: 'Sauté the onions until golden brown.', subsystem: 'Stirrer', duration: 300, temperature: 150, notes: 'Use a non-stick pan' },
      { stepNumber: 3, instruction: 'Add the tomato puree and cook until the oil separates.', subsystem: 'Stirrer', duration: 480, temperature: 120, notes: 'Stir frequently' },
      { stepNumber: 4, instruction: 'Add the spinach puree and garam masala. Cook for 5 minutes.', subsystem: 'Stirrer', duration: 300, temperature: 100 },
      { stepNumber: 5, instruction: 'Add the paneer cubes and cook for 2 minutes.', subsystem: 'Stirrer', duration: 120, temperature: 90 },
      { stepNumber: 6, instruction: 'Garnish with fresh cream and serve hot.', subsystem: 'Garnishing', quantity: 20, unit: 'ml', notes: 'Serve with naan or rice' }
    ],
    notes: 'this is the final notes for the recipe.',
    tags: ['tag1', 'tag2', 'tag3', 'tag4', 'tag5'],
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'd9af8093-d7d8-4bb7-8081-814d8e68aae8',
    title: 'Classic Tomato Soup',
    description: 'A creamy and delicious tomato soup.',
    cuisineType: 'Italian',
    difficulty: 'Medium',
    prepTime: 10,
    cookTime: 20,
    servings: 4,
    ingredients: [
      { name: 'Tomatoes', quantity: 500, unit: 'g', source: 'Refrigerator' },
      { name: 'Vegetable Broth', quantity: 500, unit: 'ml', source: 'Other' },
      { name: 'Onion', quantity: 1, unit: 'piece', source: 'Other' },
      { name: 'Garlic', quantity: 2, unit: 'piece', source: 'Other' },
      { name: 'Cream', quantity: 100, unit: 'ml', source: 'Refrigerator' }
    ],
    steps: [
      { stepNumber: 1, instruction: 'Chop the onion and garlic.' },
      { stepNumber: 2, instruction: 'Sauté onion and garlic in a pot.' },
      { stepNumber: 3, instruction: 'Add tomatoes and vegetable broth.', subsystem: 'Stirrer', duration: 15 },
      { stepNumber: 4, instruction: 'Blend the soup until smooth.', subsystem: 'Blender' },
      { stepNumber: 5, instruction: 'Stir in the cream and season with salt and pepper.', subsystem: 'Stirrer' }
    ],
    tags: ['soup', 'vegetarian', 'comfort food'],
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'd831d4c9-c1b6-4dac-891a-976ada77c3bf',
    title: 'Simple Chicken Stir-fry',
    description: 'A quick and healthy chicken stir-fry.',
    cuisineType: 'Asian',
    difficulty: 'Hard',
    prepTime: 15,
    cookTime: 10,
    servings: 2,
    ingredients: [
      { name: 'Chicken Breast', quantity: 200, unit: 'g', source: 'Refrigerator' },
      { name: 'Broccoli', quantity: 150, unit: 'g', source: 'Refrigerator' },
      { name: 'Bell Pepper', quantity: 1, unit: 'piece', source: 'Other' },
      { name: 'Soy Sauce', quantity: 50, unit: 'ml', source: 'Other' },
      { name: 'Rice', quantity: 200, unit: 'g', source: 'Other' }
    ],
    steps: [
      { stepNumber: 1, instruction: 'Cook the rice.' },
      { stepNumber: 2, instruction: 'Chop the chicken and vegetables.' },
      { stepNumber: 3, instruction: 'Stir-fry the chicken in a wok.', subsystem: 'Stirrer' },
      { stepNumber: 4, instruction: 'Add the vegetables and stir-fry for a few minutes.', subsystem: 'Stirrer' },
      { stepNumber: 5, instruction: 'Add the soy sauce and serve with rice.' }
    ],
    tags: ['stir-fry', 'chicken', 'healthy'],
    createdAt: new Date(),
    updatedAt: new Date(),
  }
];

export const createRecipe = async (recipeData: Omit<Recipe, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> => {
  const newRecipe: Recipe = {
    ...recipeData,
    id: uuidv4(),
    createdAt: new Date(),
    updatedAt: new Date(),
  };
  recipes.push(newRecipe);
  return newRecipe.id;
};

export const getRecipes = async (): Promise<Recipe[]> => {
  return [...recipes];
};

export const getRecipe = async (id: string): Promise<Recipe | null> => {
  const recipe = recipes.find((r) => r.id === id);
  return recipe ? { ...recipe } : null;
};

export const updateRecipe = async (id: string, recipeData: Partial<Recipe>): Promise<void> => {
  const recipeIndex = recipes.findIndex((r) => r.id === id);
  if (recipeIndex !== -1) {
    recipes[recipeIndex] = {
      ...recipes[recipeIndex],
      ...recipeData,
      updatedAt: new Date(),
    };
  }
};

export const deleteRecipe = async (id: string): Promise<void> => {
  recipes = recipes.filter((r) => r.id !== id);
};

export const searchRecipes = async (searchTerm: string): Promise<Recipe[]> => {
  if (!searchTerm) {
    return getRecipes();
  }
  const lowercasedTerm = searchTerm.toLowerCase();
  return recipes.filter(recipe =>
    recipe.title.toLowerCase().includes(lowercasedTerm)
  );
};
