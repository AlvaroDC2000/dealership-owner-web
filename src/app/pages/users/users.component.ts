import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  OwnerApiService,
  UserRow,
  UserFilters,
  IdNameRow,
  CreateUserRequest
} from '../../core/services/owner-api.service';
import { forkJoin } from 'rxjs';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.css']
})
export class UsersComponent implements OnInit {

  users: UserRow[] = [];
  error: string | null = null;
  loading = true;

  loadingFilters = true;
  filtersError: string | null = null;

  roles: IdNameRow[] = [];
  dealerships: IdNameRow[] = [];

  filters: UserFilters = {
    dealershipId: null,
    roleId: null,
    active: null
  };

  showCreateForm = false;
  creating = false;

  createError: string | null = null;
  createSuccess: string | null = null;

  private readonly allowedRoleNames = new Set(['SALES', 'MECHANIC']);
  rolesForCreate: IdNameRow[] = [];

  newEmployee: CreateUserRequest = {
    dealershipId: 0,
    roleId: 0,
    username: '',
    password: '',
    fullName: ''
  };

  constructor(private api: OwnerApiService) {}

  ngOnInit(): void {
    this.loadFilterReferenceData();
    this.loadUsers();
  }

  loadFilterReferenceData(): void {
    this.loadingFilters = true;
    this.filtersError = null;

    forkJoin({
      roles: this.api.getRoles(),
      dealerships: this.api.getDealerships()
    }).subscribe({
      next: ({ roles, dealerships }) => {
        this.roles = [...roles].sort((a, b) => a.name.localeCompare(b.name));
        this.dealerships = [...dealerships].sort((a, b) => a.name.localeCompare(b.name));

        this.rolesForCreate = this.roles.filter(r => this.allowedRoleNames.has(r.name));

        if (this.showCreateForm) {
          this.resetCreateFormDefaults();
        }

        this.loadingFilters = false;
      },
      error: () => {
        this.filtersError = 'Error loading filter options';
        this.loadingFilters = false;
      }
    });
  }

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

  clearFilters(): void {
    this.filters = {
      dealershipId: null,
      roleId: null,
      active: null
    };
    this.loadUsers();
  }

  toggleCreateForm(): void {
    this.showCreateForm = !this.showCreateForm;
    this.createError = null;
    this.createSuccess = null;

    if (this.showCreateForm) {
      this.resetCreateFormDefaults();
    }
  }

  private resetCreateFormDefaults(): void {
    const defaultDealershipId = this.dealerships.length > 0 ? this.dealerships[0].id : 0;
    const defaultRoleId = this.rolesForCreate.length > 0 ? this.rolesForCreate[0].id : 0;

    this.newEmployee = {
      dealershipId: defaultDealershipId,
      roleId: defaultRoleId,
      username: '',
      password: '',
      fullName: ''
    };
  }

  createEmployee(): void {
    this.createError = null;
    this.createSuccess = null;

    if (!this.newEmployee.fullName.trim()) {
      this.createError = 'Full name is required';
      return;
    }
    if (!this.newEmployee.username.trim()) {
      this.createError = 'Username is required';
      return;
    }
    if (!this.newEmployee.password.trim()) {
      this.createError = 'Password is required';
      return;
    }
    if (!this.newEmployee.dealershipId || this.newEmployee.dealershipId <= 0) {
      this.createError = 'Dealership is required';
      return;
    }
    if (!this.newEmployee.roleId || this.newEmployee.roleId <= 0) {
      this.createError = 'Role is required';
      return;
    }

    this.creating = true;

    this.api.createUser({
      dealershipId: this.newEmployee.dealershipId,
      roleId: this.newEmployee.roleId,
      username: this.newEmployee.username.trim(),
      password: this.newEmployee.password,
      fullName: this.newEmployee.fullName.trim()
    }).subscribe({
      next: () => {
        this.creating = false;
        this.createSuccess = 'Employee created successfully';
        this.showCreateForm = false;
        this.loadUsers();
      },
      error: (err) => {
        this.creating = false;
        const apiMsg =
          err?.error?.message ||
          err?.error?.error ||
          (typeof err?.error === 'string' ? err.error : null);

        this.createError = apiMsg ? String(apiMsg) : 'Error creating employee';
      }
    });
  }

  roleBadgeClass(roleName: string): string {
    const r = (roleName || '').toUpperCase();
    if (r === 'OWNER') return 'badge role-owner';
    if (r === 'SALES') return 'badge role-sales';
    if (r === 'MECHANIC') return 'badge role-mechanic';
    if (r === 'CHIEF_MECHANIC') return 'badge role-chief';
    return 'badge';
  }

  activeBadgeClass(active: boolean): string {
    return active ? 'badge ok' : 'badge no';
  }
}

