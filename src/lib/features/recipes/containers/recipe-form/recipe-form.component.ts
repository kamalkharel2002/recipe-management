import { Component, ElementRef, Input, OnInit, ViewChild, inject, signal } from '@angular/core';
import { AbstractControl, FormArray, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { InputTextModule } from 'primeng/inputtext';
import { InputNumberModule } from 'primeng/inputnumber';
import { ButtonModule } from 'primeng/button';
import { MultiSelectModule } from 'primeng/multiselect';
import { FileUpload, FileUploadModule, FileUploadHandlerEvent } from 'primeng/fileupload';
import { MessageModule } from 'primeng/message';
import { RecipeFormFactory } from '../../forms/recipe-form.factory';
import { RecipeService } from '../../services/recipe.service';
import { IngredientFormComponent } from '../../components/ingredient-form/ingredient-form.component';
import { StepFormComponent } from '../../components/step-form/step-form.component';
import { RecipeImageComponent } from '../../components/recipe-image/recipe-image.component';
import { NotificationService } from '@core/services/notification.service';
import { TagService } from '@features/tags/services/tag.service';
import { Tag } from '@features/tags/models/tag.model';

@Component({
  selector: 'app-recipe-form',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    InputTextModule,
    InputNumberModule,
    ButtonModule,
    MultiSelectModule,
    FileUploadModule,
    MessageModule,
    IngredientFormComponent,
    StepFormComponent,
    RecipeImageComponent,
  ],
  templateUrl: './recipe-form.component.html',
})
export class RecipeFormComponent implements OnInit {
  @Input() recipeId: number | null = null;
  @ViewChild('fu') fileUpload!: FileUpload;

  private recipeFormFactory = inject(RecipeFormFactory);
  private recipeService = inject(RecipeService);
  private tagService = inject(TagService);
  private notificationService = inject(NotificationService);
  private router = inject(Router);

  form: FormGroup = this.recipeFormFactory.create();
  saving = signal(false);
  availableTags = signal<Tag[]>([]);
  imagePreview = signal<string | null>(null);
  imageError = signal<string | null>(null);

  ngOnInit(): void {
    this.tagService.getAll().subscribe((tags) => this.availableTags.set(tags));

    if (this.recipeId != null) {
      this.recipeService.getById(this.recipeId).subscribe((recipe) => {
        this.recipeFormFactory.patchWithRecipe(this.form, recipe);
        this.imagePreview.set(recipe.imageUrl || null);
      });
    }
  }

  get ingredients(): FormArray {
    return this.form.get('ingredients') as FormArray;
  }

  get steps(): FormArray {
    return this.form.get('steps') as FormArray;
  }

  get tagOptions(): string[] {
    return this.availableTags().map((tag) => tag.name);
  }

  onImageSelect(event: FileUploadHandlerEvent): void {
    const file = event.files[0];
    if (!file) return;

    if (!['image/jpeg', 'image/png'].includes(file.type)) {
      this.imageError.set('Only JPG or PNG files are allowed.');
      this.fileUpload.clear();
      return;
    }

    this.imageError.set(null);
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result as string;
      this.imagePreview.set(dataUrl);
      this.form.patchValue({ imageUrl: dataUrl });
      this.fileUpload.clear();
    };
    reader.readAsDataURL(file);
  }

  removeImage(): void {
    this.imagePreview.set(null);
    this.imageError.set(null);
    this.form.patchValue({ imageUrl: '' });
  }

  formatSize(bytes: number): string {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.saving.set(true);
    const draft = this.form.value;

    const request = this.recipeId != null
      ? this.recipeService.update(this.recipeId, draft)
      : this.recipeService.create(draft);

    request.subscribe({
      next: (recipe) => {
        this.saving.set(false);
        this.notificationService.success(
          this.recipeId != null ? 'Recipe updated' : 'Recipe created',
        );
        this.router.navigate(['/recipes', recipe.id]);
      },
      error: () => {
        this.saving.set(false);
        this.notificationService.error('Something went wrong', 'Please try again.');
      },
    });
  }
}
