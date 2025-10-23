import { Recipe, RecipeStatus, RecipeDifficulty } from './types';
import { v4 as uuidv4 } from 'uuid';

let recipes: Recipe[] = [
  {
    id: 'f0a1b2c3-d4e5-f6g7-h8i9-j0k1l2m3n4o5',
    title: 'Chocolate Chip Cookies',
    description: 'Classic homemade chocolate chip cookies.',
    cuisineType: 'American',
    difficulty: 'Easy',
    prepTime: 20,
    cookTime: 15,
    servings: 24,
    ingredients: [
      { ingredientId: "a1b2c3d4-e5f6-7g8h-9i0j-k1l2m3n4o5p6", name: 'Flour', quantity: 250, unit: 'g' },
      { ingredientId: "b2c3d4e5-f6g7-8h9i-0j1k-l2m3n4o5p6q7", name: 'Eggs', quantity: 1, unit: 'pcs' },
      { ingredientId: "c3d4e5f6-g7h8-9i0j-1k2l-m3n4o5p6q7r8", name: 'Butter', quantity: 150, unit: 'g' },
      { ingredientId: "e5f6g7h8-i9j0-1k2l-3m4n-o5p6q7r8s9t0", name: 'Chocolate Chips', quantity: 200, unit: 'g' },
      { ingredientId: "g7h8i9j0-k1l2-3m4n-5o6p-q7r8s9t0u1v2", name: 'Salt', quantity: 1, unit: 'tsp' },
      { ingredientId: "h8i9j0k1-l2m3-4n5o-6p7q-r8s9t0u1v2w3", name: 'Brown Sugar', quantity: 100, unit: 'g' }
    ],
    steps: [
      { stepNumber: 1, instruction: 'Preheat oven to 180C.', duration: 120 },
      { stepNumber: 2, instruction: 'Cream together butter and brown sugar.', subsystem: 'Stirrer', duration: 300 },
      { stepNumber: 3, instruction: 'Beat in the egg.', subsystem: 'Stirrer', duration: 120 },
      { stepNumber: 4, instruction: 'Stir in flour and salt.', subsystem: 'Stirrer', duration: 180 },
      { stepNumber: 5, instruction: 'Fold in chocolate chips.', subsystem: 'Stirrer', duration: 120 },
      { stepNumber: 6, instruction: 'Drop by spoonfuls onto a baking sheet.', duration: 180 },
      { stepNumber: 7, instruction: 'Bake for 12-15 minutes.', subsystem: 'Steamer', duration: 810, temperature: 180 }
    ],
    notes: 'For a chewier cookie, use more brown sugar.',
    tags: ['dessert', 'baking', 'cookies'],
    status: 'approved',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'a2b3c4d5-e6f7-g8h9-i0j1-k2l3m4n5o6p7',
    title: 'Simple Omelette',
    description: 'A quick and easy breakfast omelette.',
    cuisineType: 'French',
    difficulty: 'Easy',
    prepTime: 5,
    cookTime: 5,
    servings: 1,
    ingredients: [
        { ingredientId: "b2c3d4e5-f6g7-8h9i-0j1k-l2m3n4o5p6q7", name: 'Eggs', quantity: 2, unit: 'pcs' },
        { ingredientId: "c3d4e5f6-g7h8-9i0j-1k2l-m3n4o5p6q7r8", name: 'Butter', quantity: 10, unit: 'g' },
        { ingredientId: "g7h8i9j0-k1l2-3m4n-5o6p-q7r8s9t0u1v2", name: 'Salt', quantity: 1, unit: 'tsp' }
    ],
    steps: [
        { stepNumber: 1, instruction: 'Whisk eggs and salt in a bowl.', duration: 120 },
        { stepNumber: 2, instruction: 'Melt butter in a pan over medium heat.', subsystem: 'Stirrer', duration: 60, temperature: 120 },
        { stepNumber: 3, instruction: 'Pour in the eggs and cook until set.', subsystem: 'Stirrer', duration: 180, temperature: 120 },
        { stepNumber: 4, instruction: 'Fold the omelette in half and serve.', duration: 30 }
    ],
    tags: ['breakfast', 'eggs', 'quick'],
    status: 'draft',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'b3c4d5e6-f7g8-h9i0-j1k2-l3m4n5o6p7q8',
    title: 'Fudgy Brownies',
    description: 'Rich and fudgy chocolate brownies.',
    cuisineType: 'American',
    difficulty: 'Medium',
    prepTime: 15,
    cookTime: 25,
    servings: 16,
    ingredients: [
        { ingredientId: "a1b2c3d4-e5f6-7g8h-9i0j-k1l2m3n4o5p6", name: 'Flour', quantity: 100, unit: 'g' },
        { ingredientId: "c3d4e5f6-g7h8-9i0j-1k2l-m3n4o5p6q7r8", name: 'Butter', quantity: 200, unit: 'g' },
        { ingredientId: "e5f6g7h8-i9j0-1k2l-3m4n-o5p6q7r8s9t0", name: 'Chocolate Chips', quantity: 150, unit: 'g' },
        { ingredientId: "b2c3d4e5-f6g7-8h9i-0j1k-l2m3n4o5p6q7", name: 'Eggs', quantity: 3, unit: 'pcs' },
        { ingredientId: "h8i9j0k1-l2m3-4n5o-6p7q-r8s9t0u1v2w3", name: 'Brown Sugar', quantity: 200, unit: 'g' }
    ],
    steps: [
        { stepNumber: 1, instruction: 'Preheat oven to 175C.', duration: 120 },
        { stepNumber: 2, instruction: 'Melt butter and 100g of chocolate chips together.', subsystem: 'Stirrer', duration: 240, temperature: 80 },
        { stepNumber: 3, instruction: 'In a separate bowl, whisk together eggs and brown sugar.', duration: 180 },
        { stepNumber: 4, instruction: 'Pour the melted chocolate mixture into the egg mixture and whisk to combine.', subsystem: 'Stirrer', duration: 120 },
        { stepNumber: 5, instruction: 'Fold in the flour and remaining chocolate chips.', subsystem: 'Stirrer', duration: 180 },
        { stepNumber: 6, instruction: 'Pour into a baking pan and bake for 25 minutes.', subsystem: 'Steamer', duration: 1500, temperature: 175 }
    ],
    tags: ['dessert', 'baking', 'chocolate'],
    status: 'bot validated',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
    {
    id: 'c4d5e6f7-g8h9-i0j1-k2l3-m4n5o6p7q8r9',
    title: 'Simple Bread',
    description: 'A simple recipe for homemade bread.',
    cuisineType: 'International',
    difficulty: 'Medium',
    prepTime: 90,
    cookTime: 30,
    servings: 12,
    ingredients: [
        { ingredientId: "a1b2c3d4-e5f6-7g8h-9i0j-k1l2m3n4o5p6", name: 'Flour', quantity: 500, unit: 'g' },
        { ingredientId: "k1l2m3n4-o5p6-7q8r-8s9t-u0v1w2x3y4z5", name: 'Water', quantity: 300, unit: 'ml' },
        { ingredientId: "j0k1l2m3-n4o5-6p7q-8r9s-t0u1v2w3x4y5", name: 'Yeast', quantity: 2, unit: 'tsp' },
        { ingredientId: "g7h8i9j0-k1l2-3m4n-5o6p-q7r8s9t0u1v2", name: 'Salt', quantity: 1, unit: 'tsp' }
    ],
    steps: [
        { stepNumber: 1, instruction: 'In a large bowl, mix together flour, yeast, and salt.', duration: 180 },
        { stepNumber: 2, instruction: 'Add water and mix until a dough forms.', subsystem: 'Stirrer', duration: 300 },
        { stepNumber: 3, instruction: 'Knead the dough for 10 minutes.', duration: 600 },
        { stepNumber: 4, instruction: 'Place the dough in a greased bowl, cover, and let rise for 1 hour.', duration: 3600 },
        { stepNumber: 5, instruction: 'Punch down the dough and shape it into a loaf.', duration: 120 },
        { stepNumber: 6, instruction: 'Place the loaf on a baking sheet and let it rise for 30 minutes.', duration: 1800 },
        { stepNumber: 7, instruction: 'Preheat oven to 200C.', duration: 120 },
        { stepNumber: 8, instruction: 'Bake for 30 minutes, or until golden brown.', subsystem: 'Steamer', duration: 1800, temperature: 200 }
    ],
    tags: ['baking', 'bread'],
    status: 'taste tested',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
];

export const createRecipe = async (recipeData: Omit<Recipe, 'id' | 'createdAt' | 'updatedAt' | 'status'>): Promise<string> => {
  const newRecipe: Recipe = {
    ...recipeData,
    id: uuidv4(),
    status: 'draft',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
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
      updatedAt: new Date().toISOString(),
    };
  }
};

export const updateRecipeStatus = async (id: string, status: RecipeStatus): Promise<void> => {
  const recipeIndex = recipes.findIndex((r) => r.id === id);
  if (recipeIndex !== -1) {
    recipes[recipeIndex].status = status;
    recipes[recipeIndex].updatedAt = new Date().toISOString();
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
