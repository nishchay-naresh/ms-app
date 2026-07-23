import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Customer } from '../../models/customer';
import { CustomerService } from '../../services/customer.service';

@Component({
  selector: 'app-customer-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './customer-list.component.html',
  styleUrl: './customer-list.component.css'
})
export class CustomerListComponent implements OnInit {
  customers: Customer[] = [];
  loading = true;
  errorMessage = '';

  constructor(private readonly customerService: CustomerService) {}

  ngOnInit(): void {
    this.refreshCustomers();
  }

  refreshCustomers(): void {
    this.loadCustomers();
  }

  private loadCustomers(): void {
    this.loading = true;
    this.errorMessage = '';

    this.customerService.getCustomers().subscribe({
      next: (data: Customer[]) => {
        this.customers = data;
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Could not load customers. Verify backend is running at localhost:4041.';
        this.loading = false;
      }
    });
  }
}

