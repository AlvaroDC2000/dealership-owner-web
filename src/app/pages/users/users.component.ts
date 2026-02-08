import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { OwnerApiService, UserRow, UserFilters } from '../../core/services/owner-api.service';

/**
 * UsersComponent
 *
 * Owner area page that displays a list of employees (users).
 * The list can be filtered by:
 * - Dealership ID
 * - Role ID
 * - Active status
 *
 * Data is retrieved from the backend through OwnerApiService.
 */
@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.css']
})
export class UsersComponent implements OnInit {

  /** List of employees returned by the API */
  users: UserRow[] = [];

  /** Error message displayed in the UI when the request fails */
  error: string | null = null;

  /** Indicates whether the component is currently loading data */
  loading = true;

  /**
   * Filters bound to the UI controls (ngModel).
   * When a filter is null, it means "no filter" (send no query param).
   */
  filters: UserFilters = {
    dealershipId: null,
    roleId: null,
    active: null
  };

  /**
   * Injects the OwnerApiService used to request employee data.
   */
  constructor(private api: OwnerApiService) {}

  /**
   * Lifecycle hook executed when the component is initialized.
   * Loads the employee list for the first time (without filters).
   */
  ngOnInit(): void {
    this.loadUsers();
  }

  /**
   * Loads the employees list using the current filter values.
   * Also resets loading/error UI states before making the request.
   */
  loadUsers(): void {
    this.loading = true;
    this.error = null;

    this.api.getUsers(this.filters).subscribe({
      next: (data) => {
        this.users = data;
        this.loading = false;
      },
      error: () => {
        this.error = 'Error loading users';
        this.loading = false;
      }
    });
  }
}
