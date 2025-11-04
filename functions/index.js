/**
 * Import function triggers from their respective submodules:
 *
 * const {onCall} = require("firebase-functions/v2/https");
 * const {onDocumentWritten} = require("firebase-functions/v2/firestore");
 *
 * See a full list of supported triggers at https://firebase.google.com/docs/functions
 */

const { onCall, HttpsError } = require("firebase-functions/v2/https");
const { setGlobalOptions } = require("firebase-functions");
const logger = require("firebase-functions/logger");
const admin = require("firebase-admin");

// Initialize Firebase Admin if not already initialized
if (admin.apps.length === 0) {
  admin.initializeApp();
}

// For cost control, you can set the maximum number of containers that can be
// running at the same time. This helps mitigate the impact of unexpected
// traffic spikes by instead downgrading performance. This limit is a
// per-function limit. You can override the limit for each function using the
// `maxInstances` option in the function's options, e.g.
// `onRequest({ maxInstances: 5 }, (req, res) => { ... })`.
// NOTE: setGlobalOptions does not apply to functions using the v1 API. V1
// functions should each use functions.runWith({ maxInstances: 10 }) instead.
// In the v1 API, each function can only serve one request per container, so
// this will be the maximum concurrent request count.
setGlobalOptions({ maxInstances: 10 });

// Create and deploy your first functions
// https://firebase.google.com/docs/functions/get-started

/**
 * Calculate nutrition information for an ingredient
 * @param {Object} data - The input data containing ingredient details
 * @param {string} data.ingredientName - The name of the ingredient
 * @param {number} data.amount - The amount of the ingredient
 * @param {string} data.unit - The unit of measurement
 * @returns {Promise<Object>} The calculated nutrition information
 */
exports.calculateNutrition = onCall({ region: 'asia-south1' }, async (request) => {
  try {
    const { ingredientName, amount, unit } = request.data;
    
    // Input validation
    if (!ingredientName?.trim()) {
      throw new HttpsError('invalid-argument', 'Ingredient name is required');
    }
    if (isNaN(amount) || amount <= 0) {
      throw new HttpsError('invalid-argument', 'Amount must be a positive number');
    }
    if (!unit?.trim()) {
      throw new HttpsError('invalid-argument', 'Unit is required');
    }

    logger.log(`Calculating nutrition for ${amount} ${unit} of ${ingredientName}`);
    
    // TODO: Replace this with your actual nutrition calculation logic
    // This is a mock implementation
    const mockNutritionData = {
      calories: Math.round(100 * (amount / 100)),
      protein: Math.round(10 * (amount / 100)),
      carbs: Math.round(20 * (amount / 100)),
      fat: Math.round(5 * (amount / 100)),
      ingredient: ingredientName.trim(),
      amount: Number(amount),
      unit: unit.trim().toLowerCase(),
      timestamp: admin.firestore.FieldValue.serverTimestamp()
    };

    return mockNutritionData;
    
  } catch (error) {
    logger.error('Error in calculateNutrition:', error);
    
    // Re-throw the error if it's already an HttpsError
    if (error instanceof HttpsError) {
      throw error;
    }
    
    // Convert other errors to HttpsError
    throw new HttpsError(
      'internal', 
      error.message || 'Failed to calculate nutrition',
      { originalError: error.message }
    );
  }
});
