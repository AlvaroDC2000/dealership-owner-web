import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/auth/auth.service';

/**
 * Login component for the Owner Portal.
 *
 * Handles user authentication by collecting credentials,
 * performing basic client-side validation, and delegating
 * the authentication request to the AuthService.
 */
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  /** Username entered by the user (two-way bound to the input field). */
  username = '';

  /** Password entered by the user (two-way bound to the input field). */
  password = '';

  /** Indicates whether a login request is currently in progress. */
  loading = false;

  /** Error message displayed when validation or authentication fails. */
  error: string | null = null;

  /**
   * Creates a new LoginComponent.
   *
   * @param auth Service responsible for authentication requests.
   * @param router Angular router used for navigation after successful login.
   */
  constructor(private auth: AuthService, private router: Router) {}

  /**
   * Submits the login form.
   *
   * Performs basic validation to ensure that both username and password
   * are provided. If valid, it sends the credentials to the backend through
   * the AuthService. On success, the user is redirected to the dashboard.
   * On failure, an error message is displayed.
   */
  submit(): void {
    this.error = null;

    if (!this.username.trim()) {
      this.error = 'Username is required';
      return;
    }
    if (!this.password.trim()) {
      this.error = 'Password is required';
      return;
    }

    this.loading = true;

    this.auth.login({
      username: this.username.trim(),
      password: this.password
    }).subscribe({
      next: () => {
        this.loading = false;
        this.router.navigateByUrl('/dashboard');
      },
      error: (err) => {
        this.loading = false;

        const apiMsg =
          err?.error?.error ||
          err?.error?.message ||
          (typeof err?.error === 'string' ? err.error : null);

        this.error = apiMsg ? String(apiMsg) : 'Login failed';
      }
    });
  }
}
