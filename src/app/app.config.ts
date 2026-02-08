import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';

import { routes } from './app.routes';

/**
 * Global application configuration.
 *
 * This file replaces the traditional AppModule in modern Angular applications.
 * It defines the global providers used across the entire application.
 */
export const appConfig: ApplicationConfig = {

  /**
   * Providers available application-wide.
   */
  providers: [

    /**
     * Registers the application routes.
     * Uses the standalone router configuration defined in app.routes.ts.
     */
    provideRouter(routes),

    /**
     * Enables HttpClient for the entire application.
     * Required to perform HTTP requests to the backend API.
     */
    provideHttpClient()
  ]
};
