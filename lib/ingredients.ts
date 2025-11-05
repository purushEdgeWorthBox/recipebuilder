import { collection, getDocs, doc, getDoc, addDoc, updateDoc, deleteDoc } from "firebase/firestore";
import { db } from "./firebase";
import { Ingredient, IngredientStatus, Concentration, StorageLocation, IngredientCategory, Allergy, PhysicalProperties, NutritionalInfo, EnvironmentalInfo, BotHandlingInfo } from './types';
import { useToastUI } from "@/components/ui/toast";
import { uploadIngredientsToFirebase } from "./utils/firebaseHelperFunctions";

const ingredientsCollection = collection(db, 'ingredients');

// Helper function to validate and transform Firestore data
const validateIngredient = (data: any, id: string): Ingredient => {
  return {
    id,
    name: data.name,
    description: data.description,
    category: data.category as IngredientCategory,
    allergies: data.allergies || [],
    type: data.itemType || 'solo', // Provide a default value for type
    unit: data.unit,
    min_usage: data.minUsage,
    max_usage: data.maxUsage,
    cost_per_unit: data.costPerUnit,
    nutritionalInfo: data.nutritionalInfo,
    shelfLifeType: data.shelfLifeType,
    concentration: data.concentration as Concentration,
    storageLocation: data.storageLocation as StorageLocation,
    storage_location: data.storage_location || data.storageLocation, // Map to storage_location
    storageTemperature: data.storageTemperature,
    shelfLifeInHours: data.shelfLifeInHours || data.shelfLife,
    imageUrl: data.imageUrl,
    notes: data.notes,
    status: (data.status || 'draft') as IngredientStatus,
    createdAt: data.createdAt || new Date().toISOString(),
    updatedAt: data.updatedAt || new Date().toISOString(),
  };
};

export const getIngredients = async (): Promise<Ingredient[]> => {
  const snapshot = await getDocs(ingredientsCollection);
  return snapshot.docs.map(doc => validateIngredient(doc.data(), doc.id));
};

export const getIngredient = async (id: string): Promise<Ingredient | null> => {
  const docRef = doc(db, 'ingredients', id);
  const docSnap = await getDoc(docRef);
  if (docSnap.exists()) {
    return validateIngredient(docSnap.data(), docSnap.id);
  }
  return null;
};

export const createIngredient = async (ingredient: Omit<Ingredient, 'id' | 'createdAt' | 'updatedAt'>): Promise<Ingredient> => {
  const newIngredient = {
    ...ingredient,
    status: ingredient.status || ('draft' as IngredientStatus),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  try {
    const docRef = await addDoc(ingredientsCollection, newIngredient);
    const createdIngredient = {
      ...newIngredient,
      id: docRef.id
    };
    await uploadIngredientsToFirebase([createdIngredient]);
    return createdIngredient;
  } catch (error) {
    throw error;
  }
};

export const updateIngredient = async (id: string, updates: Partial<Omit<Ingredient, 'id' | 'createdAt' | 'updatedAt'>>): Promise<Ingredient | null> => {
  try {
    const docRef = doc(db, 'ingredients', id);
    const dataToUpdate = {...docRef, ...updates};
    await uploadIngredientsToFirebase([dataToUpdate]);
    return await getIngredient(id);
  } catch (error) {
    throw error;
  }
};

export const deleteIngredient = async (id: string): Promise<void> => {
  const docRef = doc(db, 'ingredients', id);
  await deleteDoc(docRef);
};