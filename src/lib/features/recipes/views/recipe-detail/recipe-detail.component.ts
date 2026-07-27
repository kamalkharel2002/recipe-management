import { Component, Input, inject } from '@angular/core';
import { RecipeDetailComponent } from '../../containers/recipe-detail/recipe-detail.component';
import { Location } from '@angular/common';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-recipe-detail-page',
  standalone: true,
  imports: [RecipeDetailComponent, ButtonModule],
  template: `
    <div class="flex items-center gap-2 mb-6">
      <p-button icon="pi pi-arrow-left" [text]="true" [rounded]="true" (onClick)="goBack()" />
      <h1 class="text-xl font-semibold">Recipe Detail</h1>
    </div>
    <app-recipe-detail [id]="id" />
  `,
})
export class RecipeDetailPageComponent {
  @Input() id!: string;
  private location = inject(Location);

  goBack(): void {
    this.location.back();
  }
}
