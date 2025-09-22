
import { Recipe } from './types';

let recipes: Recipe[] = [
  {
    id: '1',
    title: 'Classic Tomato Soup',
    description: 'A creamy and delicious tomato soup.',
    cuisineType: 'Italian',
    difficulty: 'Easy',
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
    id: '2',
    title: 'Simple Chicken Stir-fry',
    description: 'A quick and healthy chicken stir-fry.',
    cuisineType: 'Asian',
    difficulty: 'Medium',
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
  },
];
let nextId = 3;

export const createRecipe = async (recipeData: Omit<Recipe, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> => {
  const newRecipe: Recipe = {
    ...recipeData,
    id: (nextId++).toString(),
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
