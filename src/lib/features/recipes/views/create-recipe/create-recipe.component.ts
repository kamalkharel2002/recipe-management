import { Component, inject } from '@angular/core';
import { RecipeFormComponent } from '../../containers/recipe-form/recipe-form.component';
import { Location } from '@angular/common';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-create-recipe-page',
  standalone: true,
  imports: [RecipeFormComponent, ButtonModule],
  template: `
  <div class="max-w-4xl mx-auto px-6">
   <div class="flex items-center gap-2 mb-6">
      <p-button icon="pi pi-arrow-left" [text]="true" [rounded]="true" (onClick)="goBack()" />
      <h1 class="text-xl font-semibold">Create Recipe</h1>
    </div>
    <app-recipe-form />
    </div>
  `,
})
export class CreateRecipePageComponent {
  private location = inject(Location)

  goBack(): void {
    this.location.back();
  }
}
