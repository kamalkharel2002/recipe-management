import { Component, OnInit, inject, signal } from '@angular/core';
import { CardModule } from 'primeng/card';
import { DashboardService } from '../../services/dashboard.service';
import { AuthService } from '@features/authentication/services/auth.service';
import { NotificationService } from '@core/services/notification.service';
import { DashboardSummary } from '../../models/dashboard-summary.model';
import { SummaryCardComponent } from '../../components/summary-card/summary-card.component';
import { RecentRecipesComponent } from '../../components/recent-recipes/recent-recipes.component';
import { TagDistributionChartComponent } from '../../components/tag-distribution-chart/tag-distribution-chart.component';
import { CookTimeFormatPipe } from '@shared/pipes/cook-time-format/cook-time-format.pipe';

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
export class DashboardComponent implements OnInit {
  private dashboardService = inject(DashboardService);
  private notificationService = inject(NotificationService);
  authService = inject(AuthService);

  summary = signal<DashboardSummary | null>(null);
  loading = signal(true);

  ngOnInit(): void {
    this.dashboardService.getSummary().subscribe({
      next: (summary) => {
        this.summary.set(summary);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
        this.notificationService.error('Failed to load dashboard');
      },
    });
  }
}
