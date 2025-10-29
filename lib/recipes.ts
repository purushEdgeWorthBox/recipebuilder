
import { collection, getDocs, doc, getDoc, addDoc, updateDoc, deleteDoc } from "firebase/firestore";
import { db } from "./firebase";
import { Recipe, RecipeStatus } from './types';
import { useToastUI } from "@/components/ui/toast";

const recipesCollection = collection(db, 'recipes');

export const createRecipe = async (recipeData: Omit<Recipe, 'id' | 'createdAt' | 'updatedAt' | 'status'>): Promise<string> => {
    const toast = useToastUI();
  const newRecipe = {
    ...recipeData,
    status: 'draft',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  try {
    const docRef = await addDoc(recipesCollection, newRecipe);
    toast.success("Recipe created successfully!");
    return docRef.id;
  } catch (error) {
    toast.error("Failed to create recipe.");
    throw error;
  }
};

export const getRecipes = async (): Promise<Recipe[]> => {
  const snapshot = await getDocs(recipesCollection);
  return snapshot.docs.map(doc => ({ ...doc.data(), id: doc.id })) as Recipe[];
};

export const getRecipe = async (id: string): Promise<Recipe | null> => {
  const docRef = doc(db, 'recipes', id);
  const docSnap = await getDoc(docRef);
  if (docSnap.exists()) {
    return { ...docSnap.data(), id: docSnap.id } as Recipe;
  }
  return null;
};

export const updateRecipe = async (id: string, recipeData: Partial<Recipe>): Promise<void> => {
  const docRef = doc(db, 'recipes', id);
  await updateDoc(docRef, { ...recipeData, updatedAt: new Date().toISOString() });
};

export const updateRecipeStatus = async (id: string, status: RecipeStatus): Promise<void> => {
  const docRef = doc(db, 'recipes', id);
  await updateDoc(docRef, { status, updatedAt: new Date().toISOString() });
};

export const deleteRecipe = async (id: string): Promise<void> => {
  const docRef = doc(db, 'recipes', id);
  await deleteDoc(docRef);
};

export const searchRecipes = async (searchTerm: string): Promise<Recipe[]> => {
  const allRecipes = await getRecipes();
  if (!searchTerm) {
    return allRecipes;
  }
  const lowercasedTerm = searchTerm.toLowerCase();
  return allRecipes.filter(recipe =>
    recipe.title.toLowerCase().includes(lowercasedTerm)
  );
};
