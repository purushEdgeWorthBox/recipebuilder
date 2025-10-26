import { collection, getDocs, doc, getDoc, addDoc, updateDoc, deleteDoc } from "firebase/firestore";
import { db } from "./firebase";
import { Ingredient, IngredientStatus, Concentration, StorageLocation, Unit } from './types';

const ingredientsCollection = collection(db, 'ingredients');

// Helper function to validate and transform Firestore data
const validateIngredient = (data: any, id: string): Ingredient => {
  return {
    id,
    name: data.name,
    description: data.description,
    concentration: data.concentration as Concentration,
    storageLocation: data.storageLocation as StorageLocation,
    shelfLifeInHours: data.shelfLifeInHours,
    storageTemperature: data.storageTemperature,
    unit: data.unit as Unit,
    status: data.status as IngredientStatus,
    tags: data.tags || [],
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

export const addIngredient = async (ingredient: Omit<Ingredient, 'id' | 'createdAt' | 'updatedAt'>): Promise<Ingredient> => {
  const newIngredient = {
    ...ingredient,
    status: ingredient.status || ('draft' as IngredientStatus),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  const docRef = await addDoc(ingredientsCollection, newIngredient);
  return validateIngredient(newIngredient, docRef.id);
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