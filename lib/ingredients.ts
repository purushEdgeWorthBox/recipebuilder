import { Ingredient } from './types';

export let ingredients: Ingredient[] = [
  {
    id: '1',
    name: 'Sugar',
    description: 'Sweetener',
    concentration: 'high',
    storageLocation: 'toppings',
    hasExpiry: false,
    shelfLifeInHours: 365 * 24, // 1 year
    unit: 'g',
    status: 'approved',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '2',
    name: 'Milk',
    description: 'Dairy product',
    concentration: 'low',
    storageLocation: 'refrigerator',
    hasExpiry: true,
    expiryDate: new Date(new Date().setDate(new Date().getDate() + 7)).toISOString(),
    shelfLifeInHours: 7 * 24, // 1 week
    storageTemperature: 4,
    unit: 'ml',
    status: 'approved',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '3',
    name: 'Coffee Beans',
    concentration: 'medium',
    storageLocation: 'peristaltic',
    hasExpiry: false,
    shelfLifeInHours: 720, // 30 days
    unit: 'g',
    status: 'draft',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

export const getIngredients = async (): Promise<Ingredient[]> => {
  return Promise.resolve(ingredients);
};

export const getIngredient = async (id: string): Promise<Ingredient | null> => {
    const ingredient = ingredients.find(i => i.id === id);
    return Promise.resolve(ingredient || null);
};

export const addIngredient = async (ingredient: Omit<Ingredient, 'id' | 'createdAt' | 'updatedAt'>): Promise<Ingredient> => {
    const newIngredient: Ingredient = {
        ...ingredient,
        id: (ingredients.length + 1).toString(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
    };
    ingredients.push(newIngredient);
    return Promise.resolve(newIngredient);
};

export const updateIngredient = async (id: string, updates: Partial<Omit<Ingredient, 'id' | 'createdAt' | 'updatedAt'>>): Promise<Ingredient | null> => {
    const index = ingredients.findIndex(i => i.id === id);
    if (index !== -1) {
        ingredients[index] = { ...ingredients[index], ...updates, updatedAt: new Date().toISOString() };
        return Promise.resolve(ingredients[index]);
    }
    return Promise.resolve(null);
};

export const deleteIngredient = async (id: string): Promise<void> => {
    ingredients = ingredients.filter(i => i.id !== id);
    return Promise.resolve();
};
