export type Unit =
  | "g" | "kg" | "mg"
  | "ml" | "L" | "drops"
  | "cup" | "piece";

export type IngredientSource =
  | "Refrigerator"
  | "Toppings"
  | "Garnishing"
  | "Peristaltic Pump"
  | "Other";

export type Subsystem =
  | "Refrigerator"
  | "Steamer"
  | "Stirrer"
  | "Ghee Dispenser"
  | "Toppings"
  | "Peristaltic"
  | "Blender"
  | "Garnishing"
  | "Cup Dispenser";

export interface Ingredient {
  name: string;
  quantity: number;
  unit: Unit;
  source: IngredientSource;
  notes?: string;
}

export interface Step {
  stepNumber: number;
  instruction: string;
  subsystem?: Subsystem;
  duration?: number;
  temperature?: number;
  quantity?: number;
  unit?: Unit;
  notes?: string;
}

export interface Recipe {
  id: string;
  title: string;
  description?: string;
  cuisineType?: string;
  difficulty: "Easy" | "Medium" | "Hard";
  prepTime?: number;
  cookTime?: number;
  servings?: number;
  ingredients: Ingredient[];
  steps: Step[];
  notes?: string;
  tags?: string[];
  createdAt: any; // Using 'any' for Firestore ServerTimestamp
  updatedAt: any; // Using 'any' for Firestore ServerTimestamp
}
