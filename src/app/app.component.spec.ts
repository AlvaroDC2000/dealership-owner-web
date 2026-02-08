import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';

/**
 * AppComponent
 *
 * Root component of the Angular application.
 * Acts as the main layout container and hosts the router outlet
 * where all routed pages (Dashboard, Employees, etc.) are rendered.
 */
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {

  /**
   * Application title.
   * Required for Angular default unit tests (app.component.spec.ts).
   */
  title = 'dealership-owner-web';
}

