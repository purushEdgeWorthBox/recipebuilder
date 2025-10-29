import { collection, getDocs, doc, getDoc, addDoc, updateDoc, deleteDoc } from "firebase/firestore";
import { db } from "./firebase";
import { Ingredient, IngredientStatus, Concentration, StorageLocation, FoodCategory, DietaryClassification, Allergy, PhysicalProperties, NutritionalInfo, EnvironmentalInfo, BotHandlingInfo } from './types';
import { useToastUI } from "@/components/ui/toast";

const ingredientsCollection = collection(db, 'ingredients');

// Helper function to validate and transform Firestore data
const validateIngredient = (data: any, id: string): Ingredient => {
  return {
    id,
    name: data.name,
    description: data.description,
    category: data.category as FoodCategory,
    dietaryClassification: data.dietaryClassification || [],
    allergies: data.allergies,
    physicalProperties: data.physicalProperties,
    nutritionalInfo: data.nutritionalInfo,
    environmentalInfo: data.environmentalInfo,
    concentration: data.concentration as Concentration,
    storageLocation: data.storageLocation as StorageLocation,
    storageTemperature: data.storageTemperature,
    shelfLifeInHours: data.shelfLifeInHours,
    botHandlingInfo: data.botHandlingInfo,
    tags: data.tags || [],
    imageUrl: data.imageUrl,
    notes: data.notes,
    status: data.status as IngredientStatus,
    createdAt: data.createdAt,
    updatedAt: data.updatedAt,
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
  const toast = useToastUI();
  const newIngredient = {
    ...ingredient,
    status: ingredient.status || ('draft' as IngredientStatus),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  try {
    const docRef = await addDoc(ingredientsCollection, newIngredient);
    toast.success("Ingredient created successfully!");
    return validateIngredient(newIngredient, docRef.id);
  } catch (error) {
    toast.error("Failed to create ingredient.");
    throw error;
  }
};

export const updateIngredient = async (id: string, updates: Partial<Omit<Ingredient, 'id' | 'createdAt' | 'updatedAt'>>): Promise<Ingredient | null> => {
  const docRef = doc(db, 'ingredients', id);
  await updateDoc(docRef, { ...updates, updatedAt: new Date().toISOString() });
  return await getIngredient(id);
};

export const deleteIngredient = async (id: string): Promise<void> => {
  const docRef = doc(db, 'ingredients', id);
  await deleteDoc(docRef);
};