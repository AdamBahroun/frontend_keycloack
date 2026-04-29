import { Injectable, inject } from '@angular/core';
import Keycloak from 'keycloak-js';

@Injectable({ providedIn: 'root' })
export class KeycloakHelperService {
  private keycloak = inject(Keycloak);

  get isloggedIn(): boolean {
    return !!this.keycloak.authenticated;
  }

  get loggedUser(): string {
    return (this.keycloak.tokenParsed?.['preferred_username']) ?? '';
  }

  isAdmin(): boolean {
    const roles: string[] = this.keycloak.tokenParsed?.['realm_access']?.['roles'] ?? [];
    return roles.includes('ADMIN');
  }
}
