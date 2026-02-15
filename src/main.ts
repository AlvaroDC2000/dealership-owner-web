import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';

import { AppComponent } from './app/app.component';
import { routes } from './app/app.routes';

/**
 * Application bootstrap entry point.
 *
 * Initializes the Angular application using the standalone API.
 * Instead of bootstrapping an NgModule, the root component
 * (AppComponent) is bootstrapped directly.
 */
bootstrapApplication(AppComponent, {

  /**
   * Global providers available at application startup.
   *
   * - HttpClient for backend communication.
   * - Router configured with the application routes.
   */
  providers: [
    provideHttpClient(),
    provideRouter(routes)
  ]

/**
 * Logs any bootstrap error to the console.
 */
}).catch(err => console.error(err));
