import { Recipe } from '@features/recipes/models/recipe.model';

export interface DashboardSummary {
  totalRecipes: number;
  totalTags: number;
  averageCookTime: number;
  recentRecipes: Recipe[];
  recipesPerTag: { tag: string; count: number }[];
}
