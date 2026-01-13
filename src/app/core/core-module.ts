import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavBar } from './nav-bar/nav-bar';
import { AppRoutingModule } from '../app-routing-module';
import { Footer } from './footer/footer';

@NgModule({
  declarations: [NavBar, Footer],
  imports: [CommonModule, AppRoutingModule],
  exports: [NavBar, Footer],
})
export class CoreModule {}
