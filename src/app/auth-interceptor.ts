import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { OAuthService } from 'angular-oauth2-oidc';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const oauth = inject(OAuthService);
  // verify that user have the token
  const token = oauth.getAccessToken();
  // If user have the token / user is logged in
  if (token) {
    // Add the token in the Http request Header
    req = req.clone({ setHeaders: { Authorization: `Bearer ${token}` } });
  }
  // Process the next thing
  return next(req);
  //return next(req);
};
