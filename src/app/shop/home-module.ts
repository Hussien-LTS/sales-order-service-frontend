import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductListComponent } from './products/products';
import { HomeComponent } from './Home/home';
import { About } from './about/about';
import { Contact } from './contact/contact';

@NgModule({
  declarations: [HomeComponent, ProductListComponent, About, Contact],
  imports: [CommonModule],
  exports: [HomeComponent],
})
export class HomeModule {}
