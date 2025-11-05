export type Concentration = "low" | "medium" | "high";
export type StorageLocation =
  | "refrigerator"
  | "toppings"
  | "peristaltic"
  | "ghee_dispenser"
  | "garnishing";

export type StorageType =
  | "days"
  | "hours";
  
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

interface IngredientCategory {
  id: string;
  name: string;
  description?: string;
  subcategories: {
    id: string;
    name: string;
    description?: string;
  }[];
}

const ingredientCategories: IngredientCategory[] = [
  {
    id: "texture_flavor",
    name: "Texture & Flavor",
    subcategories: [
      { id: "texture", name: "Texture" },
      { id: "flavor", name: "Flavor" },
      { id: "texture_flavor_enhancer", name: "Texture & Flavor Enhancer" }
    ]
  },
  {
    id: "flavor_components",
    name: "Flavor Components",
    subcategories: [
      { id: "flavor_enhancer", name: "Flavor Enhancer" },
      { id: "flavor_base", name: "Flavor Base" },
      { id: "flavoring_blend", name: "Flavoring Blend" },
      { id: "composite_spice_flavor_base", name: "Composite Spice-Flavor Base" },
      { id: "composite_sauce_base", name: "Composite Sauce Base" },
      { id: "acidic_sweet_flavor_base", name: "Acidic-Sweet Flavor Base" },
      { id: "umami_base", name: "Umami Base / Texture Enhancer" }
    ]
  },
  {
    id: "vegetable_plant",
    name: "Vegetable & Plant Bases",
    subcategories: [
      { id: "vegetable_base", name: "Vegetable Base" },
      { id: "vegetable", name: "Vegetable" },
      { id: "vegetable_low_carb", name: "Vegetable Base / Low-carb Filler" },
      { id: "vegetable_crunch", name: "Vegetable Crunch Base" }
    ]
  },
  {
    id: "spices_seasonings",
    name: "Spices & Seasonings",
    subcategories: [
      { id: "seasoning_base", name: "Seasoning Base" },
      { id: "spice_base", name: "Spice Base" },
      { id: "base_spice", name: "Base Spice" },
      { id: "spice_blend", name: "Spice Blend" },
      { id: "aromatic_spice_blend", name: "Aromatic Spice Blend" },
      { id: "tangy_spice_blend", name: "Tangy Spice Blend" },
      { id: "herb_blend", name: "Herb Blend" },
      { id: "colorant_flavoring", name: "Colorant & Flavoring Spice" },
      { id: "natural_colorant", name: "Natural Colorant" },
      { id: "herbal_aromatic_powder", name: "Herbal Aromatic Powder" },
      { id: "dehydrated_flavor_base", name: "Dehydrated Flavor Base" }
    ]
  },
  {
    id: "dairy_fat",
    name: "Dairy & Fat Components",
    subcategories: [
      { id: "dairy_flavor_enhancer", name: "Dairy-based Flavor Enhancer" },
      { id: "dairy_solid", name: "Dairy Solid" },
      { id: "dairy_alternative", name: "Dairy Alternative" },
      { id: "dairy_fat_solid", name: "Dairy Fat Solid" },
      { id: "dairy", name: "Dairy" },
      { id: "protein_fat_base", name: "Protein-Fat Base" },
      { id: "oil", name: "Oil" },
      { id: "fat", name: "Fat" },
      { id: "aromatic_oil_infusion", name: "Aromatic Oil Infusion" }
    ]
  },
  {
    id: "sauces_condiments",
    name: "Sauces & Condiments",
    subcategories: [
      { id: "sauce", name: "Sauce" },
      { id: "condiment", name: "Condiment" },
      { id: "curry_base", name: "Curry Base Concentrate" },
      { id: "sauce_condiment", name: "Sauce / Condiment" },
      { id: "sauce_binder", name: "Sauce / Binder" },
      { id: "sauce_fat_flavoring", name: "Sauce / Fat-Based Flavoring" },
      { id: "sweetener_glaze", name: "Sweetener / Glaze" },
      { id: "base", name: "Base" }
    ]
  },
  {
    id: "sweeteners",
    name: "Sweeteners",
    subcategories: [
      { id: "sweetener", name: "Sweetener" }
    ]
  },
  {
    id: "acids_thickeners",
    name: "Acids & Thickeners",
    subcategories: [
      { id: "acidulant", name: "Acidulant" },
      { id: "thickening_agent", name: "Thickening Agent" }
    ]
  },
  {
    id: "protein_grain",
    name: "Protein & Grain Bases",
    subcategories: [
      { id: "protein_dairy", name: "Protein Base (dairy)" },
      { id: "protein_soy", name: "Protein Base (soy)" },
      { id: "legume_protein", name: "Legume Protein Base" },
      { id: "carbohydrate_base", name: "Carbohydrate Base" },
      { id: "grain_healthy", name: "Grain Base (Healthy Carb)" },
      { id: "grain_protein", name: "Grain Base (Protein-rich)" },
      { id: "whole_grain", name: "Whole Grain Base" },
      { id: "fermented_cereal", name: "Fermented Cereal Base" },
      { id: "filled_base", name: "Filled Base / Wrap Element" },
      { id: "sweet_grain", name: "Sweet Grain / Texture Enhancer" }
    ]
  },
  {
    id: "pasta_noodle",
    name: "Pasta & Noodle Bases",
    subcategories: [
      { id: "pasta_noodle", name: "Pasta / Noodle Base" },
      { id: "pasta_short", name: "Pasta Base (Short Pasta)" },
      { id: "pasta_elbow", name: "Pasta Base (Elbow Pasta)" },
      { id: "pasta_twisted", name: "Pasta Base (Twisted Pasta)" }
    ]
  },
  {
    id: "garnishes",
    name: "Garnishes",
    subcategories: [
      { id: "aromatic_garnish", name: "Aromatic Garnish" },
      { id: "crunch_garnish", name: "Crunch Garnish" },
      { id: "nutty_garnish", name: "Nutty Garnish" },
      { id: "premium_nut_garnish", name: "Premium Nut Garnish" },
      { id: "sweet_garnish", name: "Sweet Garnish" },
      { id: "sweet_tart_garnish", name: "Sweet-Tart Garnish" },
      { id: "tropical_garnish", name: "Tropical Garnish" },
      { id: "seed_garnish", name: "Seed Garnish" },
      { id: "spice_garnish", name: "Spice Garnish" },
      { id: "savory_garnish", name: "Savory Garnish" }
    ]
  }
];

export default ingredientCategories;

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

export interface NutritionalInfo {
  calories: number;
  protein: number;
  fat: number;
  carbs: number;
  fiber?: number;
  sugar?: number;
  sodium?: number;
  calcium?: number;
  iron?: number;
  vitaminA?: number;
  vitaminC?: number;
  vitamins?: Record<string, number>;
  minerals?: Record<string, number>;
}
export interface Ingredient {
  id: string;
  name: string;
  description?: string;

  // Classification
  category: IngredientCategory;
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

  // Storage & Handling
  concentration?: Concentration;
  viscosity?: number;
  storageLocation: StorageLocation;
  storageTemperature?: number;
  shelfLifeInHours: number;
  shelfLifeType: string;

  // Bot / Automation
  botHandlingInfo?: BotHandlingInfo;

  // Metadata
  tags?: string[];
  imageUrl?: string;
  notes?: string;
  status: IngredientStatus;
  createdAt?: string;
  updatedAt?: string;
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
  classification: String;
  difficulty: RecipeDifficulty;
  servings: number; //always ne to be 1 default

  ingredients: RecipeIngredient[];
  steps: Step[];

  prepTime: number;

  // Human-oriented data
  nutritionPerServing?: NutritionalInfo;
  tags?: string[];
  notes?: string;

  // Management
  status: RecipeStatus;
  createdBy?: string;
  approvedBy?: string;
  createdAt: string;
  updatedAt: string;
}
