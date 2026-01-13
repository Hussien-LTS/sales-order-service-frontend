import { Component, OnInit, inject } from '@angular/core';
import { ProductService } from './home.service';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class HomeComponent implements OnInit {
  private productService = inject(ProductService);
  products$ = this.productService.products$;

  ngOnInit() {
    this.productService.loadProducts();
  }
}
