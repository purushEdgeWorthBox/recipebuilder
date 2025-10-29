export type Concentration = "low" | "medium" | "high";
export type StorageLocation =
  | "refrigerator"
  | "toppings"
  | "peristaltic"
  | "ghee_dispenser"
  | "garnishing";
 
export type Unit =
  | "g"
  | "ml";
 
export type IngredientStatus =
  | "draft"
  | "quality_checked"
  | "approved"
  | "inactive"
  | "out_of_stock"
  | "deleted";
 
export type FoodCategory =
  | "Vegetable"
  | "Fruit"
  | "Grain"
  | "Protein"
  | "Dairy"
  | "Fat/Oil"
  | "Sweetener"
  | "Spice/Herb"
  | "Beverage"
  | "Condiment"
  | "Processed"
  | "Additive"
  | "Other";
 
export type DietaryClassification =
  | "vegan"
  | "vegetarian"
  | "non-vegetarian"
  | "gluten-free"
  | "lactose-free"
  | "keto"
  | "kosher"
  | "none";
 
export type Allergy =
  | "milk"
  | "egg"
  | "fish"
  | "shellfish"
  | "tree_nuts"
  | "peanuts"
  | "wheat"
  | "soy"
  | "sesame"
  | "none";
 
export type Subsystem =
  | "Refrigerator"
  | "Steamer"
  | "Stirrer"
  | "Ghee Dispenser"
  | "Toppings"
  | "Peristaltic"
  | "Blender"
  | "Garnishing"
  | "Gantry"
  | "Heater";
 
  export type PreferredContainerType =
  | "canister"           // sealed cylindrical container for dry or powdered ingredients
  | "plastic_container"  // general-purpose plastic box or tray for solids or semi-solids
  | "milton"             // insulated container to maintain temperature (hot/cold)
  | "freezer_container"  // cold-stored container for frozen ingredients
  | "bottle";            // used for liquid ingredients like milk, ghee, or syrups
 
export interface PhysicalProperties {
  density?: number; // g/ml
  viscosity?: number; // mPa·s
  meltingPoint?: number; // °C
  boilingPoint?: number;
  pH?: number;
  particleSize?: string; // e.g. "fine", "coarse"
  flowRate?: number; // ml/s (important for pumps)
  color?: string;
  aromaProfile?: string; // "sweet", "spicy", etc.
}
 
export interface NutritionalInfo {
  calories: number;
  protein: number;
  fat: number;
  carbohydrates: number;
  fiber?: number;
  sugar?: number;
  sodium?: number;
  vitamins?: Record<string, number>;
  minerals?: Record<string, number>;
}
 
export interface EnvironmentalInfo {
  carbonFootprint?: number; // kg CO2e/kg
  waterUsage?: number; // L/kg
  recyclable?: boolean;
  biodegradable?: boolean;
  packagingMaterial?: string;
}
 
export interface BotHandlingInfo {
  compatibleSubsystems: Subsystem[];
  idealDispenseRate?: number; // ml/s or g/s
  minLoadQuantity?: number;
  maxLoadQuantity?: number;
  reloadFrequencyInHours?: number;
  preferredContainerTypes?: PreferredContainerType[];
  cleanCycleRequired?: boolean;
}
 
export interface AlternativeIngredient {
  ingredientId: string;
  name: string;
  quantityAdjustment: number;
  notes?: string;
}
 
 
export interface Ingredient {
  id: string;
  name: string;
  description?: string;
 
  // Classification
  category: FoodCategory;
  dietaryClassification: DietaryClassification[];
  allergies?: Allergy[];
  type: 'combo' | 'solo';
  item_type?: 'powder' | 'liquid' | 'solid' | 'semi-solid';
  subcategory?: string;
  flavor?: string;
  color?: string;
  aroma?: string;
  pH_level?: number;
  preservatives?: boolean;
  preservation_method?: string;
  expiry_date?: Date | string;
  allergens?: string;
  hazard_classification?: string;
  safety_data_sheet_url?: string;
  storage_instructions?: string;
  storage_temperature?: string;
  shelf_life?: number;
  unit?: Unit;
  min_usage?: number;
  max_usage?: number;
  combined_ingredients?: string[];
  alternative_ingredients?: AlternativeIngredient[];
  shelf_life_days?: number;
  // Inventory & Cost
  storage_location: string;
  cost_per_unit?: number;
  currency?: string;

  // Physical & Chemical
  physicalProperties?: PhysicalProperties;
 
  // Nutritional & Source
  nutritionalInfo?: NutritionalInfo;
  environmentalInfo?: EnvironmentalInfo;
 
  // Storage & Handling
  concentration?: Concentration;
  viscosity?: number;
  storageLocation: StorageLocation;
  storageTemperature?: number;
  shelfLifeInHours: number;
 
  // Bot / Automation
  botHandlingInfo?: BotHandlingInfo;
 
  // Metadata
  tags?: string[];
  imageUrl?: string;
  notes?: string;
  status: IngredientStatus;
  createdAt: string;
  updatedAt: string;
}

export type RecipeDifficulty = "Easy" | "Medium" | "Hard";
export type RecipeStatus =
  | "draft"
  | "bot_validated"
  | "taste_tested"
  | "approved"
  | "archived"
  | "deleted";
 
export interface RecipeIngredient {
  ingredientId: string;
  name: string;
  quantity: number;
  unit: Unit;
  subsystem?: Subsystem;
  preheatRequired?: boolean;
  alternatives?: AlternativeIngredient[];
  mixSpeed?: number;
}
 
export interface Step {
  stepNumber: number;
  instruction: string;
  subsystem?: Subsystem;
  duration: number; // in seconds or minutes
  temperature?: number;
  quantity?: number;
  unit?: Unit;
  notes?: string;
}
 
export interface RecipeAnalytics {
  totalCalories: number;
  totalPrepTime: number;
  totalCookTime: number;
  avgCookingTemp?: number;
  estimatedEnergyUsage?: number; // watt-hours
}
 
export interface Recipe {
  id: string;
  title: string;
  description: string;
  cuisineType: string;
  difficulty: RecipeDifficulty;
  servings: number;
 
  ingredients: RecipeIngredient[];
  steps: Step[];
 
  prepTime: number;
  cookTime: number;
  totalTime?: number;
 
  // Human-oriented data
  nutritionPerServing?: NutritionalInfo;
  tags?: string[];
  notes?: string;
 
  // Analytics
  analytics?: RecipeAnalytics;
 
  // Management
  status: RecipeStatus;
  createdBy?: string;
  approvedBy?: string;
  createdAt: string;
  updatedAt: string;
}
