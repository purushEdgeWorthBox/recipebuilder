
interface ShelfLife {
    value: number;
    unit: 'days' | 'months' | 'hours';
}

interface StorageType {
    shelf_life: ShelfLife;
    temperature?: {
        value: number;
        unit: 'celsius' | 'fahrenheit';
    };
}

export interface AlternativeIngredient {
  id: string;
  name: string;
  reason?: string; // why it's an alternative
  compatibility_score?: number; // 0–100
}

export interface NutritionData {
  calories?: number;
  protein?: number;
  carbs?: number;
  fat?: number;
  fiber?: number;
  sugar?: number;
  sodium?: number;
  vitamins?: Record<string, number>; // e.g., { "Vitamin C": 25 }
  minerals?: Record<string, number>; // e.g., { "Iron": 2.3 }
}

export interface NutritionalValue extends NutritionData {}

export interface Ingredient {
    id: string;
    name: string;
    description?: string;
    calories?: number;
    protein?: number;
    carbs?: number;
    fat?: number;
    nutrition?: NutritionData;

    // Classification
    type: 'combo' | 'solo';
    item_type?: 'powder' | 'liquid' | 'solid' | 'semi-solid';
    category?: string; // e.g., "Sweetener", "Preservative", "Base", "Colorant"
    subcategory?: string; // finer classification

    // Composition
    concentration?: 'high' | 'medium' | 'low';
    viscosity?: 'high' | 'medium' | 'low';
    flavor?: string;
    color?: string;
    aroma?: string;
    pH_level?: number; // relevant for cosmetic or chemical ingredients

    // Preservation & Safety
    preservatives?: boolean;
    preservation_method?: string;
    expiry_date?: Date | string;
    shelf_life_days?: number;
    storage_instructions?: string;
    storage_temperature?: string; // e.g., "Room Temp", "Refrigerated", "Frozen"
    allergens?: string;
    hazard_classification?: string; // e.g., "Irritant", "Flammable", "Non-Hazardous"
    safety_data_sheet_url?: string;

    // Inventory & Cost
    storage_location: string; // subsystem name
    unit: 'ml' | 'g' | 'kg' | 'l' | 'piece' | string;
    cost_per_unit?: number;
    currency?: string; // e.g., "INR", "USD"
    min_usage?: number;
    max_usage?: number;

    // Linked Data
    combined_ingredients?: string[];
    alternative_ingredients?: AlternativeIngredient[];

    // Quality & Status
    status: 'active' | 'inactive' | 'draft' | 'quality_checked' | 'pending_approval' | 'deleted';

    // Metadata
    image_url?: string;
    tags?: string[];
    created_at: Date | string;
    updated_at: Date | string;
    // Nutrition Info
    nutritional_value?: NutritionalValue;
}


// Types for Recipe
interface RecipeIngredient {
    id: string;
    name?: string; // For display purposes
    quantity: number;
    unit: 'ml' | 'g' | 'kg' | 'l' | 'piece' | string;
    notes?: string;
    item_usage?: 'base' |  'addOn' |'garnish' | 'seasoning' | 'preservative' | 'colorant' | 'flavorant' | 'other';
    preparation_notes?: string;
}

interface RecipeStep {
    id: string;
    step_number: number;
    instruction: string;
    subsystem?: string;
    duration?: {
        value: number;
        unit: 'seconds' | 'minutes' | 'hours';
    };
    temperature?: {
        value: number;
        unit: 'celsius' | 'fahrenheit';
    };
    quantity?: number;
    unit?: string;
    notes?: string;
    ingredients_used?: Array<{
        ingredient_id: string;
        quantity: number;
        unit: string;
    }>;
}

export interface Recipe {
    id: string;
    name: string;
    description?: string;
    image_url?: string;
    cuisine?: string;
    difficulty?: 'easy' | 'medium' | 'hard' | 'expert';
    preparation_time: number; // in minutes
    cooking_time: number; // in minutes
    servings: number;
    ingredients: RecipeIngredient[];
    tags?: string[];
    notes?: string;
    steps: RecipeStep[];
    created_at: Date | string;
    updated_at: Date | string;
    status: 'active' | 'inactive' | 'draft' | 'quality_checked' | 'pending_approval' | 'deleted';
    video_url?: string;
    nutrition_info?: {
        calories?: number;
        protein?: number;
        carbs?: number;
        fat?: number;
        [key: string]: any;
    };
    dietary_info?: {
        vegetarian?: boolean;
        vegan?: boolean;
        gluten_free?: boolean;
        dairy_free?: boolean;
        [key: string]: boolean | undefined;
    };
    ratings?: {
        average?: number;
        count?: number;
    };
    cost_per_serve?: number;
}

// For API responses
export interface ApiResponse<T> {
    data: T;
    message?: string;
    success: boolean;
    statusCode?: number;
}

// For paginated responses
export interface PaginatedResponse<T> {
    data: T[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
}

// For search and filter options
export interface SearchFilterOptions {
    query?: string;
    tags?: string[];
    status?: string[];
    min_rating?: number;
    difficulty?: string[];
    prep_time_max?: number;
    cooking_time_max?: number;
    ingredients?: string[];
    page?: number;
    limit?: number;
    sort_by?: string;
    sort_order?: 'asc' | 'desc';
}
