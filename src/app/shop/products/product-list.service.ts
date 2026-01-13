import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class ProductListService {
  private baseURL = environment.apiUrl;
  private productsSubject = new BehaviorSubject<any[]>([]);
  products$ = this.productsSubject.asObservable();

  private dataLoaded = false;

  constructor(private http: HttpClient) {}

  loadProducts() {
    if (this.dataLoaded) {
      return; // Prevent duplicate calls
    }

    this.http.get<any>(`${this.baseURL}/products`).subscribe({
      next: (products) => {
        this.productsSubject.next(products?.data?.results);
        this.dataLoaded = true;
      },
      error: (err) => {
        console.error('Products load error:', err);
        this.dataLoaded = true;
      },
    });
  }

  refreshProducts() {
    this.dataLoaded = false;
    this.loadProducts();
  }
}
