
import { Recipe, RecipeStatus, RecipeDifficulty } from './types';
import { v4 as uuidv4 } from 'uuid';

let recipes: Recipe[] = [
  {
    id: 'c22984ba-795d-4ddd-b294-b661e40c4976',
    title: 'Palak Paneer',
    description: 'A classic Indian dish with spinach and cottage cheese.',
    cuisineType: 'Indian',
    difficulty: 'Easy',
    prepTime: 15,
    cookTime: 25,
    servings: 4,
    ingredients: [
      { ingredientId: "1", name: 'Paneer', quantity: 200, unit: 'g' },
      { ingredientId: "2", name: 'Spinach', quantity: 500, unit: 'g' },
      { ingredientId: "3", name: 'Onion', quantity: 1, unit: 'pcs' },
      { ingredientId: "4", name: 'Tomatoes', quantity: 2, unit: 'pcs' },
      { ingredientId: "5", name: 'Garam Masala', quantity: 10, unit: 'g' },
      { ingredientId: "6", name: 'Fresh Cream', quantity: 20, unit: 'ml' }
    ],
    steps: [
      { stepNumber: 1, instruction: 'Blanch the spinach and then puree it.', subsystem: 'Blender', duration: 180, temperature: 100, quantity: 500, unit: 'g', notes: 'Be careful with hot water' },
      { stepNumber: 2, instruction: 'Sauté the onions until golden brown.', subsystem: 'Stirrer', duration: 300, temperature: 150, notes: 'Use a non-stick pan' },
      { stepNumber: 3, instruction: 'Add the tomato puree and cook until the oil separates.', subsystem: 'Stirrer', duration: 480, temperature: 120, notes: 'Stir frequently' },
      { stepNumber: 4, instruction: 'Add the spinach puree and garam masala. Cook for 5 minutes.', subsystem: 'Stirrer', duration: 300, temperature: 100 },
      { stepNumber: 5, instruction: 'Add the paneer cubes and cook for 2 minutes.', subsystem: 'Stirrer', duration: 120, temperature: 90 },
      { stepNumber: 6, instruction: 'Garnish with fresh cream and serve hot.', subsystem: 'Garnishing', duration: 60, quantity: 20, unit: 'ml', notes: 'Serve with naan or rice' }
    ],
    notes: 'For a richer flavor, you can add a tablespoon of cashew paste.',
    tags: ['indian', 'vegetarian', 'main course'],
    status: 'approved',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'd9af8093-d7d8-4bb7-8081-814d8e68aae8',
    title: 'Classic Tomato Soup',
    description: 'A creamy and delicious tomato soup.',
    cuisineType: 'Italian',
    difficulty: 'Easy',
    prepTime: 10,
    cookTime: 20,
    servings: 4,
    ingredients: [
      { ingredientId: "4", name: 'Tomatoes', quantity: 500, unit: 'g' },
      { ingredientId: "7", name: 'Vegetable Broth', quantity: 500, unit: 'ml' },
      { ingredientId: "3", name: 'Onion', quantity: 1, unit: 'pcs' },
      { ingredientId: "8", name: 'Garlic', quantity: 2, unit: 'pcs' },
      { ingredientId: "6", name: 'Cream', quantity: 100, unit: 'ml' }
    ],
    steps: [
      { stepNumber: 1, instruction: 'Chop the onion and garlic.', duration: 300 },
      { stepNumber: 2, instruction: 'Sauté onion and garlic in a pot.', duration: 300 },
      { stepNumber: 3, instruction: 'Add tomatoes and vegetable broth.', duration: 120 },
      { stepNumber: 4, instruction: 'Blend the soup until smooth.', duration: 180 },
      { stepNumber: 5, instruction: 'Stir in the cream and season with salt and pepper.', duration: 60 }
    ],
    tags: ['soup', 'vegetarian', 'comfort food'],
    status: 'draft',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'd831d4c9-c1b6-4dac-891a-976ada77c3bf',
    title: 'Simple Chicken Stir-fry',
    description: 'A quick and healthy chicken stir-fry.',
    cuisineType: 'Asian',
    difficulty: 'Medium',
    prepTime: 15,
    cookTime: 10,
    servings: 2,
    ingredients: [
      { ingredientId: "9", name: 'Chicken Breast', quantity: 200, unit: 'g' },
      { ingredientId: "10", name: 'Broccoli', quantity: 150, unit: 'g' },
      { ingredientId: "11", name: 'Bell Pepper', quantity: 1, unit: 'pcs' },
      { ingredientId: "12", name: 'Soy Sauce', quantity: 50, unit: 'ml' },
      { ingredientId: "13", name: 'Rice', quantity: 200, unit: 'g' }
    ],
    steps: [
      { stepNumber: 1, instruction: 'Cook the rice.', duration: 900 },
      { stepNumber: 2, instruction: 'Chop the chicken and vegetables.', duration: 600 },
      { stepNumber: 3, instruction: 'Stir-fry the chicken in a wok.', duration: 300 },
      { stepNumber: 4, instruction: 'Add the vegetables and stir-fry for a few minutes.', duration: 300 },
      { stepNumber: 5, instruction: 'Add the soy sauce and serve with rice.', duration: 120 }
    ],
    tags: ['stir-fry', 'chicken', 'healthy'],
    status: 'bot validated',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'a1b2c3d4-e5f6-7g8h-9i0j-k1l2m3n4o5p6',
    title: 'Spaghetti Carbonara',
    description: 'A classic Italian pasta dish.',
    cuisineType: 'Italian',
    difficulty: 'Medium',
    prepTime: 10,
    cookTime: 15,
    servings: 2,
    ingredients: [
        { ingredientId: "14", name: 'Spaghetti', quantity: 200, unit: 'g' },
        { ingredientId: "15", name: 'Pancetta', quantity: 100, unit: 'g' },
        { ingredientId: "16", name: 'Eggs', quantity: 2, unit: 'pcs' },
        { ingredientId: "17", name: 'Parmesan Cheese', quantity: 50, unit: 'g' },
        { ingredientId: "8", name: 'Garlic', quantity: 1, unit: 'pcs' }
    ],
    steps: [
        { stepNumber: 1, instruction: 'Cook spaghetti according to package directions.', duration: 600 },
        { stepNumber: 2, instruction: 'Fry pancetta until crispy.', duration: 420 },
        { stepNumber: 3, instruction: 'Whisk eggs and parmesan cheese in a bowl.', duration: 120 },
        { stepNumber: 4, instruction: 'Drain spaghetti and add to the pancetta.', duration: 60 },
        { stepNumber: 5, instruction: 'Pour in egg mixture and toss to combine.', duration: 120 }
    ],
    tags: ['pasta', 'italian', 'classic'],
    status: 'taste tested',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'q9w8e7r6-t5y4-u3i2-o1p0-a9s8d7f6g5h4',
    title: 'Beef Tacos',
    description: 'Classic beef tacos with all the fixings.',
    cuisineType: 'Mexican',
    difficulty: 'Easy',
    prepTime: 20,
    cookTime: 15,
    servings: 4,
    ingredients: [
        { ingredientId: "18", name: 'Ground Beef', quantity: 500, unit: 'g' },
        { ingredientId: "19", name: 'Taco Shells', quantity: 8, unit: 'pcs' },
        { ingredientId: "20", name: 'Lettuce', quantity: 100, unit: 'g' },
        { ingredientId: "4", name: 'Tomatoes', quantity: 2, unit: 'pcs' },
        { ingredientId: "21", name: 'Cheddar Cheese', quantity: 100, unit: 'g' }
    ],
    steps: [
        { stepNumber: 1, instruction: 'Brown the ground beef in a skillet.', duration: 600 },
        { stepNumber: 2, instruction: 'Warm the taco shells.', duration: 120 },
        { stepNumber: 3, instruction: 'Chop the lettuce and tomatoes.', duration: 300 },
        { stepNumber: 4, instruction: 'Grate the cheddar cheese.', duration: 180 },
        { stepNumber: 5, instruction: 'Assemble the tacos and serve.', duration: 300 }
    ],
    tags: ['tacos', 'mexican', 'beef'],
    status: 'draft',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'z1x2c3v4-b5n6-m7l8-k9j0-h1g2f3d4s5a6',
    title: 'Vegan Lentil Soup',
    description: 'A hearty and healthy vegan lentil soup.',
    cuisineType: 'Vegan',
    difficulty: 'Hard',
    prepTime: 15,
    cookTime: 45,
    servings: 6,
    ingredients: [
        { ingredientId: "22", name: 'Lentils', quantity: 250, unit: 'g' },
        { ingredientId: "23", name: 'Carrots', quantity: 2, unit: 'pcs' },
        { ingredientId: "24", name: 'Celery', quantity: 2, unit: 'pcs' },
        { ingredientId: "3", name: 'Onion', quantity: 1, unit: 'pcs' },
        { ingredientId: "7", name: 'Vegetable Broth', quantity: 1000, unit: 'ml' }
    ],
    steps: [
        { stepNumber: 1, instruction: 'Chop the carrots, celery, and onion.', duration: 600 },
        { stepNumber: 2, instruction: 'Sauté the vegetables in a large pot.', duration: 420 },
        { stepNumber: 3, instruction: 'Add the lentils and vegetable broth.', duration: 60 },
        { stepNumber: 4, instruction: 'Bring to a boil and then simmer for 40 minutes.', duration: 2400 },
        { stepNumber: 5, instruction: 'Season with salt and pepper to taste.', duration: 60 }
    ],
    tags: ['vegan', 'soup', 'healthy'],
    status: 'approved',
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
