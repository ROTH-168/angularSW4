import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink, RouterOutlet, RouterLinkActive } from '@angular/router';
import { dateTimestampProvider } from 'rxjs/internal/scheduler/dateTimestampProvider';
import { Product } from './product/product';

import { Category } from './category/category';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule, FormsModule, Product, Category, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = ('WELCME TO ANGULAR SW4');
  // Decleaar varlabel using TypeScript
  
  studentid: number = 100;
  studentname: string = "Tuy Rathana";
  subject: String = "Web Development III";
  dob: Date = new Date("2026-04-16");
  productid: Number = 1;
  productname: String ="Iphone";
  qty: number = 3;
  price: number = 800;
  description: String = "High performent Laptop";
  created_date: Date = new Date("2026-04-16");
  amount: number; 
  category: string = "Computer";


  constructor() {
    
    this.amount = this.qty * this.price;
  }
}