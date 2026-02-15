import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OwnerApiService, OwnerSummary } from '../../core/services/owner-api.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {

  summary: OwnerSummary | null = null;
  error: string | null = null;

  // Donut configuration
  readonly r = 42;
  readonly c = 2 * Math.PI * this.r;

  constructor(private api: OwnerApiService) {}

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

  get salesTotal(): number {
    return this.summary ? Number(this.summary.salesTotal || 0) : 0;
  }

  get salesCount(): number {
    return this.summary ? Number(this.summary.salesCount || 0) : 0;
  }

  get unsoldCount(): number {
    return this.summary ? Number(this.summary.unsoldStockCount || 0) : 0;
  }

  // Total vehicles for donut
  get donutTotal(): number {
    return this.salesCount + this.unsoldCount;
  }

  get salesPct(): number {
    const total = this.donutTotal;
    return total > 0 ? this.salesCount / total : 0;
  }

  get stockPct(): number {
    const total = this.donutTotal;
    return total > 0 ? this.unsoldCount / total : 0;
  }

  get salesDash(): string {
    const v = this.c * this.salesPct;
    return `${v} ${this.c - v}`;
  }

  get stockDash(): string {
    const v = this.c * this.stockPct;
    return `${v} ${this.c - v}`;
  }

  get stockOffset(): number {
    return -this.c * this.salesPct;
  }

  formatPct(p: number): string {
    return `${Math.round(p * 100)}%`;
  }
}
