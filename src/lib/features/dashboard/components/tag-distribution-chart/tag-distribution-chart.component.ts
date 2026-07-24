import { Component, Input, OnChanges, effect, inject } from '@angular/core';
import { ChartModule } from 'primeng/chart';
import { ChartConfiguration } from 'chart.js';
import { ThemeService } from '@core/services/theme.service';

@Component({
  selector: 'app-tag-distribution-chart',
  standalone: true,
  imports: [ChartModule],
  template: `
    @if (data.length) {
      <p-chart type="bar" [data]="chartData" [options]="chartOptions" [style]="{ height: '280px' }" />
    } @else {
      <div class="flex flex-col items-center justify-center py-16 text-neutral-400 gap-2">
        <i class="pi pi-chart-bar text-3xl"></i>
        <p class="text-sm">No tagged recipes yet.</p>
      </div>
    }
  `,
})
export class TagDistributionChartComponent implements OnChanges {
  @Input({ required: true }) data: { tag: string; count: number }[] = [];

  private theme = inject(ThemeService);

  chartData: ChartConfiguration<'bar'>['data'] = { labels: [], datasets: [] };
  chartOptions: ChartConfiguration<'bar'>['options'] = {};

  constructor() {
    effect(() => {
      this.theme.isDark();
      this.buildChart();
    });
  }

  ngOnChanges(): void {
    this.buildChart();
  }

  private buildChart(): void {
    const isDark = this.theme.isDark();
    const textColor = isDark ? '#a1a1aa' : '#71717a';
    const gridColor = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.05)';

    this.chartData = {
      labels: this.data.map((d) => d.tag),
      datasets: [
        {
          data: this.data.map((d) => d.count),
          backgroundColor: '#4ade80',
          hoverBackgroundColor: '#22c55e',
          borderRadius: 8,
          maxBarThickness: 44,
        },
      ],
    };

    this.chartOptions = {
      responsive: true,
      maintainAspectRatio: false,
      animation: { duration: 700, easing: 'easeOutQuart' },
      plugins: { legend: { display: false } },
      scales: {
        x: { ticks: { color: textColor }, grid: { display: false } },
        y: { beginAtZero: true, ticks: { color: textColor, stepSize: 1 }, grid: { color: gridColor } },
      },
    };
  }
}
