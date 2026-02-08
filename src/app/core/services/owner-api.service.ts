import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';

export interface OwnerSummary {
  salesCount: number;
  salesTotal: number;
  repairsCount: number;
  repairsTotal: number;
  unsoldStockCount: number;
}

export interface UserRow {
  id: number;
  dealershipId: number;
  dealershipName: string;
  roleId: number;
  roleName: string;
  username: string;
  fullName: string;
  active: boolean;
}

export interface UserFilters {
  dealershipId?: number | null;
  roleId?: number | null;
  active?: boolean | null;
}

@Injectable({
  providedIn: 'root'
})
export class OwnerApiService {

  private readonly base = environment.apiOwner;

  constructor(private http: HttpClient) {}

  getSummary(): Observable<OwnerSummary> {
    return this.http.get<OwnerSummary>(`${this.base}/summary`);
  }

  getUsers(filters?: UserFilters): Observable<UserRow[]> {
    const params: Record<string, string> = {};

    if (filters?.dealershipId != null) params['dealershipId'] = String(filters.dealershipId);
    if (filters?.roleId != null) params['roleId'] = String(filters.roleId);
    if (filters?.active != null) params['active'] = String(filters.active);

    return this.http.get<UserRow[]>(`${this.base}/users`, { params });
  }
}
