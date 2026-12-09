
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { HttpClient } from '@angular/common/http';

interface Staff {
  id: number;
  name: string;
  email: string;
  phone: string;
  department: string;
  role: string;
  status: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  staff: Staff[] = [];
  loading = true;
  error = '';

  constructor(
    private http: HttpClient,
    private cdr: ChangeDetectorRef
  ) {}

  get totalStaff() {
    return this.staff.length;
  }

  get activeStaff() {
    return this.staff.filter(s => s.status === 'Active').length;
  }

  get inactiveStaff() {
    return this.staff.filter(s => s.status === 'Inactive').length;
  }

  ngOnInit() {
    this.loadStaff();
  }

  loadStaff() {
    this.loading = true;

    this.http.get<Staff[]>('http://localhost:5000/api/staff')
      .subscribe({
        next: (data) => {
          this.staff = data;
          this.loading = false;
          this.cdr.detectChanges();
        },
        error: (err) => {
          console.error('API Error:', err);
          this.error = 'Unable to load staff. Please check backend.';
          this.loading = false;
          this.cdr.detectChanges();
        }
      });
  }
}
