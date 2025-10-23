import { Ingredient } from './types';
import { v4 as uuidv4 } from 'uuid';

export let ingredients: Ingredient[] = [
  {
    id: 'a1b2c3d4-e5f6-7g8h-9i0j-k1l2m3n4o5p6',
    name: 'Flour',
    description: 'All-purpose flour',
    concentration: 'high',
    storageLocation: 'peristaltic',
    shelfLifeInHours: 365 * 24,
    unit: 'g',
    status: 'approved',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'b2c3d4e5-f6g7-8h9i-0j1k-l2m3n4o5p6q7',
    name: 'Eggs',
    description: 'Farm fresh eggs',
    concentration: 'medium',
    storageLocation: 'refrigerator',
    shelfLifeInHours: 30 * 24,
    storageTemperature: 4,
    unit: 'pcs',
    status: 'approved',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'c3d4e5f6-g7h8-9i0j-1k2l-m3n4o5p6q7r8',
    name: 'Butter',
    description: 'Unsalted butter',
    concentration: 'high',
    storageLocation: 'refrigerator',
    shelfLifeInHours: 60 * 24,
    storageTemperature: 4,
    unit: 'g',
    status: 'approved',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'd4e5f6g7-h8i9-0j1k-2l3m-n4o5p6q7r8s9',
    name: 'Baking Soda',
    description: 'For leavening',
    concentration: 'low',
    storageLocation: 'peristaltic',
    shelfLifeInHours: 2 * 365 * 24,
    unit: 'tsp',
    status: 'approved',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'e5f6g7h8-i9j0-1k2l-3m4n-o5p6q7r8s9t0',
    name: 'Chocolate Chips',
    description: 'Semi-sweet',
    concentration: 'medium',
    storageLocation: 'toppings',
    shelfLifeInHours: 180 * 24,
    unit: 'g',
    status: 'approved',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'f6g7h8i9-j0k1-2l3m-4n5o-p6q7r8s9t0u1',
    name: 'Vanilla Extract',
    description: 'Pure vanilla extract',
    concentration: 'low',
    storageLocation: 'peristaltic',
    shelfLifeInHours: 5 * 365 * 24,
    unit: 'ml',
    status: 'inactive',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'g7h8i9j0-k1l2-3m4n-5o6p-q7r8s9t0u1v2',
    name: 'Salt',
    description: 'Fine sea salt',
    concentration: 'low',
    storageLocation: 'peristaltic',
    shelfLifeInHours: 10 * 365 * 24,
    unit: 'tsp',
    status: 'approved',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'h8i9j0k1-l2m3-4n5o-6p7q-r8s9t0u1v2w3',
    name: 'Brown Sugar',
    description: 'Light brown sugar',
    concentration: 'high',
    storageLocation: 'peristaltic',
    shelfLifeInHours: 2 * 365 * 24,
    unit: 'g',
    status: 'approved',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'i9j0k1l2-m3n4-5o6p-7q8r-s9t0u1v2w3x4',
    name: 'Milk',
    description: 'Whole milk',
    concentration: 'low',
    storageLocation: 'refrigerator',
    shelfLifeInHours: 7 * 24,
    storageTemperature: 4,
    unit: 'ml',
    status: 'approved',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'j0k1l2m3-n4o5-6p7q-8r9s-t0u1v2w3x4y5',
    name: 'Yeast',
    description: 'Active dry yeast',
    concentration: 'low',
    storageLocation: 'peristaltic',
    shelfLifeInHours: 365 * 24,
    unit: 'tsp',
    status: 'approved',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
    {
    id: 'k1l2m3n4-o5p6-7q8r-8s9t-u0v1w2x3y4z5',
    name: 'Water',
    description: 'Purified water',
    concentration: 'low',
    storageLocation: 'peristaltic',
    shelfLifeInHours: 365 * 24,
    unit: 'ml',
    status: 'approved',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'l2m3n4o5-p6q7-8r9s-t0u1-v2w3x4y5z6',
    name: 'Cocoa Powder',
    description: 'Unsweetened cocoa powder',
    concentration: 'medium',
    storageLocation: 'peristaltic',
    shelfLifeInHours: 365 * 24,
    unit: 'g',
    status: 'draft',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'm3n4o5p6-q7r8-9s0t-u1v2-w3x4y5z6a7',
    name: 'Sprinkles',
    description: 'Rainbow sprinkles',
    concentration: 'low',
    storageLocation: 'toppings',
    shelfLifeInHours: 730 * 24,
    unit: 'g',
    status: 'quality_checked',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'n4o5p6q7-r8s9-0t1u-v2w3-x4y5z6a7b8',
    name: 'Almond Flour',
    description: 'Finely ground almonds',
    concentration: 'high',
    storageLocation: 'peristaltic',
    shelfLifeInHours: 180 * 24,
    unit: 'g',
    status: 'inactive',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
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
        id: uuidv4(),
        status: 'draft',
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
