import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';

/**
 * Summary metrics displayed in the owner dashboard.
 *
 * This interface matches the payload returned by the backend summary endpoint
 * and contains basic KPIs related to sales, repairs, and stock status.
 */
export interface OwnerSummary {
  salesCount: number;
  salesTotal: number;
  repairsCount: number;
  repairsTotal: number;
  unsoldStockCount: number;
}

/**
 * Represents a user row returned by the owner "users" endpoint.
 *
 * This is the shape used by the UI to render employee information and
 * apply filtering by dealership, role, and active status.
 */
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

/**
 * Optional filters supported when retrieving users from the backend.
 *
 * All properties are optional to allow flexible filtering from the UI:
 * when a filter is undefined/null, it is simply not sent as a query parameter.
 */
export interface UserFilters {
  dealershipId?: number | null;
  roleId?: number | null;
  active?: boolean | null;
}

/** Simple reference row used by combo/select controls (id + display name). */
export interface IdNameRow {
  id: number;
  name: string;
}

/**
 * Payload used to create a new employee user.
 *
 * This interface models the minimal information required by the backend
 * to register a new user in the academic scope.
 */
export interface CreateUserRequest {
  dealershipId: number;
  roleId: number;
  username: string;
  password: string;
  fullName: string;
}

/**
 * API response after creating a user.
 * If your backend returns something different (e.g., full user row),
 * we can adjust this interface without changing the component logic.
 */
export interface CreateUserResponse {
  id: number;
}

@Injectable({
  providedIn: 'root'
})
/**
 * Owner API service.
 *
 * Centralizes all HTTP calls used by the Owner Portal pages.
 * It wraps the backend endpoints under the owner scope and exposes
 * typed methods returning RxJS {@link Observable} streams.
 */
export class OwnerApiService {

  /**
   * Base URL for owner endpoints, provided through Angular environments.
   * Example: http://localhost:8080/api/owner
   */
  private readonly base = environment.apiOwner;

  /**
   * Creates a new {@code OwnerApiService}.
   *
   * @param http Angular {@link HttpClient} used to perform HTTP requests.
   */
  constructor(private http: HttpClient) {}

  /**
   * Loads the owner dashboard summary KPIs.
   *
   * @return An observable emitting the summary data returned by the backend.
   */
  getSummary(): Observable<OwnerSummary> {
    return this.http.get<OwnerSummary>(`${this.base}/summary`);
  }

  /**
   * Loads users with optional filtering parameters.
   *
   * Query parameters are only sent when the corresponding filter value is provided.
   *
   * @param filters Optional filter object (dealership, role, active status).
   * @return An observable emitting the list of users matching the filters.
   */
  getUsers(filters?: UserFilters): Observable<UserRow[]> {
    const params: Record<string, string> = {};

    if (filters?.dealershipId != null) params['dealershipId'] = String(filters.dealershipId);
    if (filters?.roleId != null) params['roleId'] = String(filters.roleId);
    if (filters?.active != null) params['active'] = String(filters.active);

    return this.http.get<UserRow[]>(`${this.base}/users`, { params });
  }

  /** Loads available roles to populate UI filters and forms. */
  getRoles(): Observable<IdNameRow[]> {
    return this.http.get<IdNameRow[]>(`${this.base}/roles`);
  }

  /** Loads available dealerships to populate UI filters and forms. */
  getDealerships(): Observable<IdNameRow[]> {
    return this.http.get<IdNameRow[]>(`${this.base}/dealerships`);
  }

  /** Creates a new employee (Sales/Mechanic in the academic scope). */
  createUser(request: CreateUserRequest): Observable<CreateUserResponse> {
    return this.http.post<CreateUserResponse>(`${this.base}/users`, request);
  }
}
