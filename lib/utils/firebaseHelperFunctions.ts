import { getFirestore, collection, query, where, getDocs } from 'firebase/firestore';

export const uploadIngredientsToFirebase = async (ingredients: any[]) => {
  try {
    console.log('🚀 Uploading ingredients in background...');
    for (const ingredient of ingredients) {
      try {
        const response = await fetch(
          'https://asia-south1-freshot-dev.cloudfunctions.net/storeIngredients',
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ ingredientData: ingredient }),
          }
        );

        if (!response.ok) throw new Error(await response.text());
        console.log(`✅ Uploaded ingredient: ${ingredient.name}`);
      } catch (error) {
        console.error(`❌ Failed to upload ingredient: ${ingredient.name}`, error);
      }
    }
    console.log('🎉 All ingredients uploaded successfully.');
  } catch (error) {
    console.error('🔥 Error uploading ingredients to Firebase:', error);
  }
};


export const checkIfIngredientExists = async (name: string) => {
  const db = getFirestore();
  const ingredientsRef = collection(db, 'ingredients');
  const q = query(ingredientsRef, where('name', '==', name));
  const snapshot = await getDocs(q);
  return !snapshot.empty;
};
