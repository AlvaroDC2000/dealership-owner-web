
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { AuthService } from './core/auth/auth.service';

/**
 * Root application component.
 *
 * Acts as the main layout wrapper of the application.
 * It provides:
 * - Top-level navigation (via template)
 * - Access to authentication state
 * - Logout handling
 *
 * Routed views are rendered through the {@link RouterOutlet}.
 */
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {

  /**
   * Creates the root component.
   *
   * @param auth Authentication service exposed to the template
   *             to control navigation visibility and session info.
   * @param router Angular router used for navigation.
   */
  constructor(public auth: AuthService, private router: Router) {}

  /**
   * Logs out the current user.
   *
   * Clears the session using the AuthService and
   * redirects the user to the login page.
   */
  logout(): void {
    this.auth.logout();
    this.router.navigateByUrl('/login');
  }
}