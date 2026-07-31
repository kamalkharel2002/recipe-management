import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { DrawerModule } from 'primeng/drawer';
import { LayoutService } from '@core/services/layout.service';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, DrawerModule],
  templateUrl: './sidebar.component.html',
})
export class SidebarComponent {
  layout = inject(LayoutService);

  links = [
    { path: '/dashboard', label: 'Dashboard', icon: 'pi pi-home' },
    { path: '/recipes', label: 'Recipes', icon: 'pi pi-book' },
    { path: '/tags', label: 'Tags', icon: 'pi pi-tags' },
  ];
}
