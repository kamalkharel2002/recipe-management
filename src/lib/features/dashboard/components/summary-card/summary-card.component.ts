import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

type CardColor = 'green' | 'blue' | 'amber';

@Component({
  selector: 'app-summary-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="relative overflow-hidden rounded-2xl border border-neutral-100 app-dark:border-neutral-800 bg-white app-dark:bg-neutral-900 p-5 shadow-sm hover:shadow-md transition-shadow duration-200 min-h-31 flex flex-col justify-between">
      <div class="flex items-start justify-between">
        <div class="flex flex-col gap-4.5">
          <span class="text-sm font-medium text-neutral-500 app-dark:text-neutral-400">{{ label }}</span>
          <span class="text-4xl font-bold tracking-tight text-neutral-900 app-dark:text-white">{{ value }}</span>
        </div>
        <div class="flex items-center justify-center w-11 h-11 rounded-xl" [ngClass]="iconBg">
          <i [ngClass]="[icon, iconColor]" class="text-lg"></i>
        </div>
      </div>
      <div class="absolute -left-9 -bottom-3 w-28 h-28 rounded-full opacity-[0.06]" [ngClass]="glow"></div>
    </div>
  `,
})
export class SummaryCardComponent {
  @Input({ required: true }) label!: string;
  @Input({ required: true }) value!: string | number;
  @Input() icon = 'pi pi-book';
  @Input() color: CardColor = 'green';

  private readonly palette: Record<CardColor, { bg: string; text: string; glow: string }> = {
    green: { bg: 'bg-green-50 app-dark:bg-green-500/10', text: 'text-green-600 app-dark:text-green-400', glow: 'bg-green-500' },
    blue: { bg: 'bg-blue-50 app-dark:bg-blue-500/10', text: 'text-blue-600 app-dark:text-blue-400', glow: 'bg-blue-500' },
    amber: { bg: 'bg-amber-50 app-dark:bg-amber-500/10', text: 'text-amber-600 app-dark:text-amber-400', glow: 'bg-amber-500' },
  };

  get iconBg(): string { return this.palette[this.color].bg; }
  get iconColor(): string { return this.palette[this.color].text; }
  get glow(): string { return this.palette[this.color].glow; }
}
