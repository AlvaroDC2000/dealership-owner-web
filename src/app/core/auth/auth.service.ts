import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Observable, tap } from 'rxjs';

export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginSession {
  userId: number;
  dealershipId: number;
  role: string;
  username: string;
  fullName: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private readonly base = environment.apiAuth;
  private readonly storageKey = 'ownerSession';

  constructor(private http: HttpClient) {}

  login(req: LoginRequest): Observable<LoginSession> {
    return this.http.post<LoginSession>(`${this.base}/login`, req).pipe(
      tap(session => {
        localStorage.setItem(this.storageKey, JSON.stringify(session));
      })
    );
  }

  logout(): void {
    localStorage.removeItem(this.storageKey);
  }

  getSession(): LoginSession | null {
    const raw = localStorage.getItem(this.storageKey);
    if (!raw) return null;

    try {
      return JSON.parse(raw) as LoginSession;
    } catch {
      localStorage.removeItem(this.storageKey);
      return null;
    }
  }

  isLoggedIn(): boolean {
    return this.getSession() != null;
  }

  isOwner(): boolean {
    const s = this.getSession();
    return !!s && s.role === 'OWNER';
  }
}
