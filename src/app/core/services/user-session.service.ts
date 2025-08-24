import { Injectable, inject, signal } from '@angular/core';
import { ApiService } from './api.service';
import { AuthService } from './auth.service';
import { UserDto } from '../models/user.dto';

type Claims = { sub?: string; userId?:string; username?:string; email?: string; profile?: string; [k: string]: any };

@Injectable({ providedIn: 'root' })
export class UserSessionService {
  private api = inject(ApiService);
  private auth = inject(AuthService);

  // estado reativo
  claims = signal<Claims | null>(null);
  displayName = signal<string>(''); // nome do usuário exibido no topo
  email = signal<string>('');       // fallback (sub)

  constructor() {
    this.restoreFromToken();
  }

  /** Deve ser chamado após login para carregar nome e claims. */
  async hydrateAfterLogin(): Promise<void> {
    this.restoreFromToken();
    await this.loadUserNameFromApi();
  }

  logout(): void {
    this.auth.logout();
    this.claims.set(null);
    this.displayName.set('');
    this.email.set('');
  }

  private restoreFromToken(): void { 
    const token = this.auth.token;
    if (!token) { this.claims.set(null); this.displayName.set(''); this.email.set(''); return; }

    const payload = this.decodeJwtPayload(token);
    this.claims.set(payload); 
    this.displayName.set(payload?.username || '');
  }

  private async loadUserNameFromApi(): Promise<void> {
    try {
       
      const c = this.claims();
      const uid = c?.userId ? Number(c.userId) : null;
      if (!uid || Number.isNaN(uid)) {
        // sem userId no token: usa email como fallback
        this.displayName.set(this.email());
        return;
      }
      const user = await this.api.get<UserDto>(`user/${uid}`).toPromise();
      const name = user?.name?.trim();
      this.displayName.set(name && name.length > 0 ? name : (this.email() || 'User'));
    } catch {
      // fallback
      this.displayName.set(this.email() || 'User');
    }
  }

  private decodeJwtPayload(token: string): Claims | null {
    try {
      const parts = token.split('.');
      if (parts.length !== 3) return null;
      const base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
      const json = decodeURIComponent(atob(base64).split('').map(c => {
        return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
      }).join(''));
      return JSON.parse(json);
    } catch {
      return null;
    }
  }
}
