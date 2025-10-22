import { Ingredient } from './types';

export let ingredients: Ingredient[] = [
  {
    id: '1',
    name: 'Sugar',
    description: 'Sweetener',
    concentration: 'high',
    storageLocation: 'toppings',
    shelfLifeInHours: 30 * 24, // 1 year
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
    shelfLifeInHours: 720, // 30 days
    unit: 'g',
    status: 'draft',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '4',
    name: 'Ghee',
    description: 'Clarified butter',
    concentration: 'high',
    storageLocation: 'ghee_dispenser',
    shelfLifeInHours: 180 * 24,
    unit: 'g',
    status: 'quality_checked',
    tags: ['dairy', 'fat'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '5',
    name: 'Cardamom',
    description: 'For garnishing',
    concentration: 'low',
    storageLocation: 'garnishing',
    shelfLifeInHours: 365 * 24,
    unit: 'pcs',
    status: 'approved',
    tags: ['spice', 'flavor'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '6',
    name: 'Rose Water',
    description: 'Aromatic flavoring',
    concentration: 'low',
    storageLocation: 'peristaltic',
    shelfLifeInHours: 730 * 24,
    unit: 'ml',
    status: 'inactive',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '7',
    name: 'Pistachios',
    description: 'For toppings',
    concentration: 'medium',
    storageLocation: 'toppings',
    shelfLifeInHours: 90 * 24,
    unit: 'g',
    status: 'approved',
    tags: ['nuts', 'topping'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '8',
    name: 'Saffron',
    description: 'For color and flavor',
    concentration: 'low',
    storageLocation: 'garnishing',
    shelfLifeInHours: 1095 * 24,
    unit: 'tsp',
    status: 'quality_checked',
    tags: ['spice', 'coloring'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '9',
    name: 'Condensed Milk',
    concentration: 'high',
    storageLocation: 'refrigerator',
    shelfLifeInHours: 30 * 24,
    storageTemperature: 5,
    unit: 'cup',
    status: 'draft',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '10',
    name: 'Almonds',
    concentration: 'medium',
    storageLocation: 'toppings',
    shelfLifeInHours: 180 * 24,
    unit: 'tbsp',
    status: 'approved',
    tags: ['nuts', 'topping'],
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
