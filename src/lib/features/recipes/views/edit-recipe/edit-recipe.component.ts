import { Component, Input, inject } from '@angular/core';
import { RecipeFormComponent } from '../../containers/recipe-form/recipe-form.component';
import { Location } from '@angular/common';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-edit-recipe-page',
  standalone: true,
  imports: [RecipeFormComponent, ButtonModule],
  template: `
  <div class="max-w-4xl mx-auto px-6">
    <div class="flex items-center gap-2 mb-6">
      <p-button icon="pi pi-arrow-left" [text]="true" [rounded]="true" (onClick)="goBack()" />
      <h1 class="text-xl font-semibold">Edit Recipe</h1>
    </div>
    <app-recipe-form [recipeId]="recipeIdAsNumber" />
  </div>
  `,
})
export class EditRecipePageComponent {
  @Input() id!: string;
  private location = inject(Location);

  get recipeIdAsNumber(): number {
    return Number(this.id);
  }

  goBack(): void {
    this.location.back();
  }
}
