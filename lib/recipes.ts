
import { Recipe } from './types';

let recipes: Recipe[] = [];
let nextId = 1;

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
