import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../service/product';

@Component({
  selector: 'app-list-product',
  imports: [ FormsModule, CommonModule],
  standalone:true,
  templateUrl: './list-product.html',
  styleUrl: './list-product.css',
})
export class ListProduct {
  products: any []=[];
  constructor(private service:ProductService){}
  ngOnInit(){
    this.loadProduct();
  }
  loadProduct(){
    this.service.getProduct() .subscribe((res:any)=>{
      this.products=res.products;
    });
  }
}
