import { Injectable } from '@angular/core';
import { Observable, forkJoin, map } from 'rxjs';
import { RecipeService } from '@features/recipes/services/recipe.service';
import { TagService } from '@features/tags/services/tag.service';
import { DashboardSummary } from '../models/dashboard-summary.model';

@Injectable({ providedIn: 'root' })
export class DashboardService {
  constructor(
    private recipeService: RecipeService,
    private tagService: TagService,
  ) {}

  getSummary(): Observable<DashboardSummary> {
    return forkJoin({
      recipes: this.recipeService.getAll(),
      tags: this.tagService.getAll(),
    }).pipe(
      map(({ recipes, tags }) => {
        const totalRecipes = recipes.length;
        const totalTags = tags.length;

        const averageCookTime = totalRecipes
          ? Math.round(recipes.reduce((sum, r) => sum + r.cookTime, 0) / totalRecipes)
          : 0;

        const recentRecipes = [...recipes]
          .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
          .slice(0, 5);

        const tagCounts = new Map<string, number>();
        recipes.forEach((recipe) => {
          recipe.tags.forEach((tag) => {
            tagCounts.set(tag, (tagCounts.get(tag) ?? 0) + 1);
          });
        });
        const recipesPerTag = Array.from(tagCounts.entries()).map(([tag, count]) => ({ tag, count }));

        return { totalRecipes, totalTags, averageCookTime, recentRecipes, recipesPerTag };
      }),
    );
  }
}
