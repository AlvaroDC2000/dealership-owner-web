import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OwnerApiService, OwnerSummary } from '../../core/services/owner-api.service';

/**
 * DashboardComponent
 *
 * Main dashboard view for the OWNER role.
 * This component retrieves and displays a global business summary:
 * - Total number of sales and sales revenue
 * - Total number of finished repairs and repair revenue
 * - Number of unsold vehicles in stock
 *
 * Data is loaded from the backend through OwnerApiService.
 */
@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {

  /**
   * Summary data returned by the backend API.
   * It is null until the request completes successfully.
   */
  summary: OwnerSummary | null = null;

  /**
   * Error message shown in the UI if the API request fails.
   */
  error: string | null = null;

  /**
   * Injects the API service used to retrieve owner-related data.
   */
  constructor(private api: OwnerApiService) {}

  /**
   * Lifecycle hook executed when the component is initialized.
   * Triggers the API call to load the dashboard summary.
   */
  ngOnInit(): void {
    this.api.getSummary().subscribe({
      next: (data) => {
        this.summary = data;
      },
      error: () => {
        this.error = 'Error loading summary';
      }
    });
  }
}
