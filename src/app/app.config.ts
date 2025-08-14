import { ApplicationConfig, inject, provideAppInitializer, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { OAuthService, provideOAuthClient } from 'angular-oauth2-oidc';
import { authConfig } from './auth.config';
import { authInterceptor } from './auth-interceptor';


// Runs during app bootstrap
function initAuth() {
 const oauth = inject(OAuthService);
 oauth.configure(authConfig);


 // Return a Promise for the initializer to await
 return (async () => {
   await oauth.loadDiscoveryDocumentAndTryLogin();

// If user dont have a token - user is not logged in
   if (!oauth.hasValidAccessToken()) {
    // Process the login flow -> show the log in page
     await oauth.initCodeFlow();
   } else {
     oauth.setupAutomaticSilentRefresh();
   }
 })();
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideAppInitializer(initAuth),              
    provideOAuthClient(),  
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideHttpClient(withInterceptors([authInterceptor])) // later we will interceptor  
  ]
};
