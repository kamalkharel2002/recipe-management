import { Routes } from '@angular/router';
import { authGuard } from '@core/guards/auth.guard';
import { noAuthGuard } from '@core/guards/no-auth.guard';

export const routes: Routes = [
  {
    path: 'login',
    canActivate: [noAuthGuard],
    loadChildren: () =>
      import('@features/authentication/authentication.routes').then(
        (m) => m.authenticationRoutes,
      ),
  },
  {
    path: '',
    canActivate: [authGuard],
    loadComponent: () =>
      import('@layout/main-layout/main-layout.component').then(
        (m) => m.MainLayoutComponent,
      ),
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      {
        path: 'dashboard',
        loadChildren: () =>
          import('@features/dashboard/dashboard.routes').then((m) => m.dashboardRoutes),
      },
      {
        path: 'recipes',
        loadChildren: () =>
          import('@features/recipes/recipes.routes').then(
            (m) => m.recipesRoutes,
          ),
      },
      {
        path: 'tags',
        loadChildren: () =>
          import('@features/tags/tags.routes').then((m) => m.tagsRoutes),
      },
    ],
  },
  {
    path: '**',
    loadComponent: () =>
      import('@shared/views/page-not-found/page-not-found.component').then(
        (m) => m.PageNotFoundComponent,
      ),
  },
];
