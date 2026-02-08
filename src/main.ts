import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';

/**
 * Application entry point.
 *
 * Bootstraps the Angular application using the standalone
 * component architecture.
 *
 * - AppComponent is the root component.
 * - appConfig provides global configuration (routing, HTTP, etc.).
 */
bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error(err));
