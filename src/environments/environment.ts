/**
 * Environment configuration for development mode.
 *
 * This file contains environment-specific variables used
 * across the Angular application.
 * It is replaced automatically when building for production.
 */
export const environment = {

    /**
     * Indicates whether the application is running
     * in production mode.
     */
    production: false,
  
    /**
     * Base URL for the Owner backend API.
     * Used by services to communicate with the Spring Boot backend.
     */
    apiOwner: 'http://localhost:8080/api/owner'
  };
  