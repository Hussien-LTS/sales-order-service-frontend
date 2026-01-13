import { Component, inject, OnInit } from '@angular/core';
import { ProductListService } from './product-list.service';

@Component({
  selector: 'app-product-list',
  standalone: false,
  templateUrl: './products.html',
  styleUrls: ['./products.scss'],
})
// export class ProductListComponent implements OnInit {
//   products: any[] = [];
//   loading = false;

//   constructor(private productService: ProductListService) {}

//   ngOnInit() {
//     this.loadAllProducts();
//   }

//   loadAllProducts() {
//     this.loading = true;
//     this.productService.getAllProducts().subscribe({
//       next: (response) => {
//         this.products = response.data?.results || [];
//         this.loading = false;
//       },
//       error: (err) => {
//         console.error(' Error:', err);
//         this.loading = false;
//       },
//     });
//   }
// }
export class ProductListComponent implements OnInit {
  private productService = inject(ProductListService);
  products$ = this.productService.products$;

  ngOnInit() {
    this.productService.loadProducts();
  }
}
