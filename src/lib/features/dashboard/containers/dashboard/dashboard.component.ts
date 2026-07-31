import { Component, inject, signal, computed } from '@angular/core';
import { CardModule } from 'primeng/card';
import { toSignal } from '@angular/core/rxjs-interop';
import { map, catchError , of} from 'rxjs';
import { DashboardService } from '../../services/dashboard.service';
import { AuthService } from '@features/authentication/services/auth.service';
import { NotificationService } from '@core/services/notification.service';
import { DashboardSummary } from '../../models/dashboard-summary.model';
import { SummaryCardComponent } from '../../components/summary-card/summary-card.component';
import { RecentRecipesComponent } from '../../components/recent-recipes/recent-recipes.component';
import { TagDistributionChartComponent } from '../../components/tag-distribution-chart/tag-distribution-chart.component';
import { CookTimeFormatPipe } from '@shared/pipes/cook-time-format/cook-time-format.pipe';

interface SummaryCardConfig {
  label: string;
  value: number | string;
  icon: string;
  color: 'green' | 'blue' | 'amber';
}
export const TEST =[
  { label: 'Total Recipes', value: 'totalRecipes', icon: 'pi pi-book', color: 'green' },
      { label: 'Total Tags', value: 'totalTags', icon: 'pi pi-tags', color: 'blue' },
      { label: 'Avg. Cook Time', value: 'time', icon: 'pi pi-clock', color: 'amber' },
      // { label: 'Avg. Cook Time', value: this.cookTimeFormat.transform(s.averageCookTime), icon: 'pi pi-clock', color: 'amber' },
]
@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CardModule,
    SummaryCardComponent,
    RecentRecipesComponent,
    TagDistributionChartComponent,
    CookTimeFormatPipe,
  ],
  templateUrl: './dashboard.component.html',
})

export class DashboardComponent {
  private dashboardService = inject(DashboardService);
  private notificationService = inject(NotificationService);
  private cookTimeFormat = new CookTimeFormatPipe();
  authService = inject(AuthService);

  // summary = signal<DashboardSummary | null>(null);
  // // loading = signal(true);
    summary = computed(() => this.summaryResult()?.summary ?? null);
  loading = computed(() => this.summaryResult() === null);

   summaryCards = computed<SummaryCardConfig[]>(() => {
    const s = this.summary();
    if (!s) return [];
    return [
      { label: 'Total Recipes', value: s.totalRecipes, icon: 'pi pi-book', color: 'green' },
      { label: 'Total Tags', value: s.totalTags, icon: 'pi pi-tags', color: 'blue' },
      { label: 'Avg. Cook Time', value: this.cookTimeFormat.transform(s.averageCookTime), icon: 'pi pi-clock', color: 'amber' },
    ];
  });

  // cardValue =  TEST.map((item) => ({
  //   ...item,
  //   value: this.summary()?.[item.value]
  // }));

  // constructor() {
  //   this.dashboardService.getSummary().subscribe({
  //     next: (summary) => {
  //       this.summary.set(summary);
  //       this.loading.set(false);
  //     },
  //     error: () => {
  //       this.loading.set(false);
  //       this.notificationService.error('Failed to load dashboard');
  //     },
  //   });
  // }

   private summaryResult = toSignal(
    this.dashboardService.getSummary().pipe(
      map((summary) => ({ summary, failed: false })),
      catchError(() => {
        this.notificationService.error('Failed to load dashboard');
        return of({ summary: null as any | null, failed: true });
      }),
    ),
    { initialValue: null },
  );



}
