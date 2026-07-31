import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { ThemeService } from '@core/services/theme.service';
import { LayoutService } from '@core/services/layout.service';
import { AuthService } from '@features/authentication/services/auth.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [ButtonModule],
  templateUrl: './header.component.html',
})
export class HeaderComponent {
  theme = inject(ThemeService);
  layout = inject(LayoutService);
  private authService = inject(AuthService);
  private router = inject(Router);

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
