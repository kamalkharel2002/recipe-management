import { Component, Input, inject } from '@angular/core';
import { Location } from '@angular/common';
import { TagFormContainerComponent } from '../../containers/tag-form/tag-form.component';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-edit-tag-page',
  standalone: true,
  imports: [TagFormContainerComponent, ButtonModule],
  template: `
      <div class="flex items-center gap-2 mb-6">
        <p-button icon="pi pi-arrow-left" [text]="true" [rounded]="true" (onClick)="goBack()" />
        <h1 class="text-xl font-semibold">Edit Tag</h1>
      </div>
      <app-tag-form-container [tagId]="tagIdAsNumber" />
  `,
})
export class EditTagPageComponent {
  @Input() id!: string;
  private location = inject(Location);

  get tagIdAsNumber(): number {
    return Number(this.id);
  }

  goBack(): void {
    this.location.back();
  }
}
