import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-recipe-image',
  standalone: true,
  template: `
    @if (src) {
      <img [src]="src" [alt]="alt" class="w-full h-full object-cover" />
    } @else {
      <img src="images/default-recipe.svg" [alt]="alt" class="w-full h-full object-cover" />
    }
  `,
})
export class RecipeImageComponent {
  @Input() src: string | null | undefined;
  @Input() alt = 'Recipe image';
}
