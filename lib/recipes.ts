import { collection, addDoc, serverTimestamp, getDocs, orderBy, query, doc, getDoc, updateDoc, deleteDoc } from 'firebase/firestore';
import { db } from './firebase';

export const createRecipe = async (recipeData) => {
  try {
    const docRef = await addDoc(collection(db, 'recipes'), {
      ...recipeData,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return docRef.id;
  } catch (error) {
    console.error('Error creating recipe: ', error);
    throw new Error('Failed to create recipe');
  }
};

export const getRecipes = async () => {
  try {
    const q = query(collection(db, 'recipes'), orderBy('createdAt', 'desc'));
    const querySnapshot = await getDocs(q);
    const recipes = querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
    return recipes;
  } catch (error) {
    console.error('Error getting recipes: ', error);
    throw new Error('Failed to get recipes');
  }
};

export const getRecipe = async (id) => {
  try {
    const docRef = doc(db, 'recipes', id);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() };
    } else {
      return null;
    }
  } catch (error) {
    console.error('Error getting recipe: ', error);
    throw new Error('Failed to get recipe');
  }
};

export const updateRecipe = async (id, recipeData) => {
  try {
    const docRef = doc(db, 'recipes', id);
    await updateDoc(docRef, {
      ...recipeData,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    console.error('Error updating recipe: ', error);
    throw new Error('Failed to update recipe');
  }
};

export const deleteRecipe = async (id) => {
  try {
    const docRef = doc(db, 'recipes', id);
    await deleteDoc(docRef);
  } catch (error) {
    console.error('Error deleting recipe: ', error);
    throw new Error('Failed to delete recipe');
  }
};
