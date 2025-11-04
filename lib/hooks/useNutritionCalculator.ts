import { GoogleGenerativeAI } from '@google/generative-ai';

export interface NutritionInfo {
  calories?: number;
  protein?: number;
  carbs?: number;
  fat?: number;
  fiber?: number;
  sugar?: number;
  [key: string]: number | string | undefined;
}

interface CalculateNutritionParams {
  ingredientName: string;
  amount: number;
  unit: string;
}

// Initialize Gemini AI
const genAI = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_API_KEY || '');

// ✅ Use correct model name - gemini-1.5-flash is more widely available
const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });



// --- Utility: parse AI response safely ---
const parseGeminiResponse = (text: string): NutritionInfo => {
  try {
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error('No JSON found');
    return JSON.parse(jsonMatch[0]);
  } catch (err) {
    console.error('Error parsing Gemini response:', err);
    throw new Error('Failed to parse nutrition information');
  }
};

// --- Main: Fetch nutrition info ---
export const getNutritionInfo = async ({
  ingredientName,
  amount,
  unit,
}: CalculateNutritionParams): Promise<NutritionInfo> => {
  if (!ingredientName || !amount || !unit) {
    throw new Error('Missing ingredientName, amount, or unit');
  }

  const prompt = `
Calculate the detailed nutrition information for ${amount} ${unit} of ${ingredientName}.
Return only a JSON object with numeric nutrition values and proper keys.
Example output:
{
  "calories": 0,
  "protein": 0,
  "carbs": 0,
  "fat": 0,
  "fiber": 0,
  "sugar": 0,
  "sodium": 0,
  "cholesterol": 0,
  "vitaminA": 0,
  "vitaminC": 0,
  "calcium": 0,
  "iron": 0
}
`;

  try {
    const result = await model.generateContent(prompt);
    const response = result.response;
    const text = response?.text?.() || '';

    if (!text.trim()) throw new Error('Empty response from Gemini');

    return parseGeminiResponse(text);
  } catch (err: any) {
    console.error('Gemini API Error:', err);
    throw new Error(`Gemini API Error: ${err.message || 'Unknown error'}`);
  }
};

// --- Aggregate nutrition from multiple ingredients ---
export const calculateTotalNutrition = async (
  ingredients: Array<{ name: string; amount: number; unit: string; }>
): Promise<NutritionInfo> => {
  try {
    const results = await Promise.all(
      ingredients.map((ingredient) =>
        getNutritionInfo({
          ingredientName: ingredient.name,
          amount: ingredient.amount,
          unit: ingredient.unit,
        })
      )
    );

    // Aggregate totals
    return results.reduce<NutritionInfo>((acc, curr) => {
      for (const key of Object.keys(curr)) {
        const value = Number(curr[key]) || 0;
        acc[key] = (Number(acc[key]) || 0) + value;
      }
      return acc;
    }, {});
  } catch (err) {
    console.error('Error calculating total nutrition:', err);
    throw new Error('Failed to calculate total nutrition');
  }
};
