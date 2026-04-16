// =============================================================
// App Config - Application-level providers (replaces AppModule)
//
// Key concepts:
//  - provideRouter() replaces RouterModule.forRoot()
//  - withComponentInputBinding() allows route params as @Input
//  - provideZoneChangeDetection() configures Zone.js
//  - No NgModule needed - this is the standalone bootstrap model
// =============================================================

import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    // Zone.js change detection with event coalescing (batches multiple events)
    provideZoneChangeDetection({ eventCoalescing: true }),

    // Router provider — replaces RouterModule.forRoot(routes)
    // withComponentInputBinding: route params can be bound directly as @Input()
    provideRouter(routes, withComponentInputBinding()),
  ],
};
