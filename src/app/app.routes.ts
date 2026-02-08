import { Routes } from '@angular/router';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { UsersComponent } from './pages/users/users.component';

/**
 * Application routes configuration.
 *
 * Defines the navigation structure for the Owner web application.
 * Each route maps a URL path to a standalone component.
 */
export const routes: Routes = [

  /**
   * Default route.
   * Redirects the root path to the dashboard.
   */
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },

  /**
   * Owner dashboard route.
   * Displays global business metrics (sales, repairs, stock).
   */
  { path: 'dashboard', component: DashboardComponent },

  /**
   * Employees management route.
   * Displays the list of users with filtering capabilities.
   */
  { path: 'users', component: UsersComponent },

  /**
   * Wildcard route.
   * Redirects any unknown URL to the dashboard.
   */
  { path: '**', redirectTo: 'dashboard' }
];
