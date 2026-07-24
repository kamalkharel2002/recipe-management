import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CookTimeFormatPipe } from '@shared/pipes/cook-time-format/cook-time-format.pipe';
import { Recipe } from '@features/recipes/models/recipe.model';

@Component({
  selector: 'app-recent-recipes',
  standalone: true,
  imports: [RouterLink, CookTimeFormatPipe],
  template: `
    <div class="flex flex-col gap-1">
      @for (recipe of recipes; track recipe.id) {
<a
          [routerLink]="['/recipes', recipe.id]"
          class="group flex items-center gap-3 p-2.5 rounded-xl hover:bg-neutral-50 app-dark:hover:bg-neutral-800 transition-colors"
        >
          <div class="flex items-center justify-center w-10 h-10 rounded-lg bg-green-50 app-dark:bg-green-500/10 text-green-600 app-dark:text-green-400 shrink-0">
            <i class="pi pi-book"></i>
          </div>
          <div class="flex-1 min-w-0">
            <p class="font-medium truncate group-hover:text-green-600 app-dark:group-hover:text-green-400 transition-colors">
              {{ recipe.title }}
            </p>
            <p class="text-xs text-neutral-500">{{ recipe.servings }} servings</p>
          </div>
          <span class="text-sm text-neutral-500 shrink-0">{{ recipe.cookTime | cookTimeFormat }}</span>
        </a>
      } @empty {
        <div class="flex flex-col items-center justify-center py-12 text-neutral-400 gap-2">
          <i class="pi pi-inbox text-3xl"></i>
          <p class="text-sm">No recipes yet.</p>
        </div>
      }
    </div>
  `,
})
export class RecentRecipesComponent {
  @Input({ required: true }) recipes: Recipe[] = [];
}
