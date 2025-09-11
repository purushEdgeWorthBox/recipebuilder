# Food Bot Recipe Manager - Project Blueprint

## Overview

We are building a Food Bot that cooks and dispenses food automatically. A chef first experiments with recipes manually (similar to how the bot cooks). Currently, the chef has no platform to record recipes in a structured way.

The goal of this project (Version 1) is to create a web application where the chef can:

*   Create new recipes
*   Store them in a structured format
*   View all recipes
*   Edit existing recipes
*   Delete recipes

Later, these structured recipes will be used by the Food Bot to automate cooking. So, the structure must be both chef-friendly (human-readable) and machine-friendly (structured for automation).

## Tech Stack

*   **Frontend Framework:** Next.js (latest version, App Router)
*   **Styling:** Tailwind CSS (clean, minimal, responsive UI)
*   **Icons:** lucide-react
*   **Database:** Firebase Firestore (for recipe storage)
*   **Authentication (optional for v1):** Firebase Auth (if login is required later)
*   **Storage (optional for v1):** Firebase Storage (for recipe images, videos, etc.)
*   **Deployment:**
    *   Frontend → Vercel
    *   Backend services → Firebase

## Core Features (MVP)

*   **Recipe CRUD**
    *   **Create Recipe:** A form where chefs can enter details. (Completed)
    *   **View Recipes:** A list/grid of all recipes stored in Firestore. (Completed)
    *   **Edit Recipe:** Update recipe details. (Completed)
    *   **Delete Recipe:** Remove unwanted recipes. (Completed)
*   **Search and Filtering**
    *   Search recipes by title and description. (Completed)
    *   Filter recipes by cuisine type and difficulty. (Completed)
*   **Recipe Data Structure (Firestore)**
    ```json
    {
      "id": "string",
      "title": "string",
      "description": "string",
      "cuisineType": "string",
      "difficulty": "Easy" | "Medium" | "Hard",
      "prepTime": "number",
      "cookTime": "number",
      "servings": "number",
      "ingredients": [
        {
          "name": "string",
          "quantity": "string",
          "source": "string"
        }
      ],
      "steps": [
        {
          "stepNumber": "number",
          "instruction": "string",
          "action": "string",
          "duration": "number",
          "temperature": "number",
          "notes": "string"
        }
      ],
      "notes": "string",
      "createdAt": "Timestamp",
      "updatedAt": "Timestamp"
    }
    ```

## UI/UX Requirements

*   **Clean and Chef-Friendly:** Minimal, distraction-free design.
*   **Form Sections:** Recipe form should be broken down into steps.
*   **Recipe List:** Grid or list view with search & filter.
*   **Responsive Design:** Works on desktop, tablet, and mobile.
*   **Consistent Styling:** Tailwind with neutral background + accent colors.

## Features Implemented

*   **Homepage:** Redirects to the main recipes listing page.
*   **Recipe List Page (`/recipes`):**
    *   Displays a list of all recipes fetched from Firestore.
    *   Each recipe is displayed in a redesigned, modern `RecipeCard`.
    *   Includes a "Create Recipe" button that navigates to the new recipe form.
    *   Shows a loading state while fetching recipes.
    *   **Search and Filtering:** Implemented a `SearchAndFilter` component to allow users to search by keyword and filter by cuisine and difficulty.
*   **Create Recipe Page (`/recipes/new`):**
    *   Presents a detailed `RecipeForm` for creating a new recipe.
    *   The form includes dynamic fields for adding/removing ingredients and cooking steps.
    *   Upon submission, the new recipe is saved to Firestore.
    *   Redirects the user back to the recipe list page after successful creation.
*   **Recipe Details Page (`/recipes/[id]`):**
    *   Displays the complete details of a single recipe.
    *   Includes an "Edit Recipe" button to navigate to the edit page.
*   **Edit Recipe Page (`/recipes/[id]/edit`):**
    *   Uses the same `RecipeForm` component, pre-filled with the existing recipe data.
    *   Allows the user to update and save changes to the recipe.
    *   Includes a "Delete" button with a confirmation dialog.

## UI Components

*   `RecipeCard`: Redesigned for a modern look with icons and better visual hierarchy. (Completed)
*   `RecipeForm`: For creating and editing recipes. (Completed)
*   `SearchAndFilter`: A new component for searching and filtering recipes. (Completed)
*   Confirmation Modal/Toast for delete. (Completed - Basic)

## Development Plan

1.  **Project Setup:**
    *   Scaffold a new Next.js project with Tailwind CSS. (Completed)
    *   Integrate Firebase SDK. (Completed)
    *   Set up Firestore database. (Completed)
2.  **Database Integration (Firestore):**
    *   Implement helpers for recipe CRUD:
        *   `createRecipe()` (Completed)
        *   `getRecipes()` (Completed)
        *   `getRecipe()` (Completed)
        *   `updateRecipe()` (Completed)
        *   `deleteRecipe()` (Completed)
3.  **Frontend Pages (Next.js):**
    *   `/` -> Redirects to `/recipes`. (Completed)
    *   `/recipes` → Show all recipes. (Completed)
    *   `/recipes/new` → Recipe creation form. (Completed)
    *   `/recipes/[id]` → View single recipe. (Completed)
    *   `/recipes/[id]/edit` → Edit recipe form. (Completed)
4.  **Form Handling:**
    *   Use controlled components with `useState`. (Completed)
    *   Validate required fields.
5.  **Visual and Functional Polish:**
    *   Redesign `RecipeCard` component. (Completed)
    *   Implement search and filtering. (Completed)
