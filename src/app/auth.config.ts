import { AuthConfig } from 'angular-oauth2-oidc';

// This is configuration file to connect to Keycloak/ to Oauth using the library that we download 
export const authConfig: AuthConfig = {
// Replace this with your realm
 issuer: 'http://localhost:8080/realms/security-api-demo',
 // Replace this with your client ID
 clientId: 'my-spa-client',
 redirectUri: window.location.origin,
 responseType: 'code',
 scope: 'openid profile email',
 requireHttps: false,     // Only for development!Change to true in production environment 
 useSilentRefresh: true,
  // Recommended additions:
 showDebugInformation: true, // Helps with debugging
 strictDiscoveryDocumentValidation: false, // If using non-standard Keycloak endpoints
 sessionChecksEnabled: true, // Helps prevent token theft
 clearHashAfterLogin: true, // Clears URL fragments after auth
  // PKCE-specific (though often defaults are fine)
 disablePKCE: false, // Ensure this is false (default)
 oidc: true // Explicitly set OIDC mode
};
