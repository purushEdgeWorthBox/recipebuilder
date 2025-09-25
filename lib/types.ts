
export type Concentration = "low" | "medium" | "high";
export type StorageLocation = "refrigerator" | "toppings" | "peristaltic" | "ghee_dispenser" | "garnishing";
export type Unit = "g" | "ml" | "pcs" | "tbsp" | "tsp" | "cup";
export type IngredientStatus = "draft" | "quality_checked" | "approved" | "inactive";
export type RecipeStatus = "draft" | "bot validated" | "taste tested" | "approved";
export type Subsystem = "Refrigerator" | "Steamer" | "Stirrer" | "Ghee Dispenser" | "Toppings" | "Peristaltic" | "Blender" | "Garnishing" | "Cup Dispenser";

export interface Ingredient {
    id: string;
    name: string;
    description?: string;
    concentration: Concentration;
    storageLocation: StorageLocation;
    shelfLifeInHours: number;
    storageTemperature?: number;
    unit: Unit;
    status: IngredientStatus;
    tags?: string[];
    createdAt: string;
    updatedAt: string;
}

export interface RecipeIngredient {
    ingredientId: string;
    name: string;
    quantity: number;
    unit: Unit;
}

export interface Step {
    stepNumber: number;
    instruction: string;
    subsystem?: Subsystem;
    duration: number;
    temperature?: number;
    quantity?: number;
    unit?: Unit;
    notes?: string;
}

export type RecipeDifficulty = "Easy" | "Medium" | "Hard";

export interface Recipe {
    id: string;
    title: string;
    description: string;
    cuisineType: string;
    difficulty: RecipeDifficulty;
    prepTime: number;
    cookTime: number;
    servings: number;
    ingredients: RecipeIngredient[];
    steps: Step[];
    status: RecipeStatus;
    notes?: string;
    tags?: string[];
    createdAt: string;
    updatedAt: string;
}
