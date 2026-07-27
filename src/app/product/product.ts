import { CommonModule } from '@angular/common';
import { Component, NgModule,QueryList}  from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-product',
  standalone:true,
  imports: [FormsModule, CommonModule,FormsModule],
  templateUrl: './product.html',
  styleUrl: './product.css',
})

  export class Product {
  searchText:string="";
  selectedCategory:string="";
  showDeleteModal=false;
  showEditModal=false;
  seletedId:number=0;
  editData:any={};

  product=[
    {
      productid: 1,
      productname: "Rolex Submariner",
      price: 10000,
      qty: 2,
      description: "Rolex Submariner",
      created_date:  new Date(),
      categoryname:  "Men Watches",
      get amount(): number {return this.price * this.qty},
      images:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNtephocv7w5aLnDg7GFSyAD0deClQqfBYhQ&s"

      
    },
    {
      productid: 2,
      productname: "Rolex GMT-Master II",
      price: 9000,
      qty: 3,
      description: "GMT-Master II",
      created_date:  new Date("2026-04-27"),
      categoryname:  "Men Watches",
      get amount(): number {return this.price * this.qty},
      images:"https://wristaficionado.com/cdn/shop/files/rolex-gmt-master-ii-16710-pepsi-stainless-steel-black-dial-rolex-42285575733492.png?v=1726484192&width=2160"

    },
    {
      productid: 3,
      productname: "Rolex Lady-Datejust",
      price: 7000,
      qty: 1,
      description: "Lady-Datejust",
      created_date:  new Date("2026-04-27"),
      categoryname:  "Women Watches",
      get amount(): number {return this.price * this.qty},
            images:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTBWgSKvPSjiS5ShI5lor2YcNJF1o1S_H9O8w&s"

    },
    {
      productid: 4,
      productname: "Rolex Daytona",
      price: 15000,
      qty: 2,
      description: "Rolex Daytona",
      created_date:  new Date(),
      categoryname:  "Men Watches",
      get amount(): number {return this.price * this.qty},
            images:"https://assets-eu-01.kc-usercontent.com/f3c6491f-b1ec-01e4-bf22-cb84ae84970c/eaa7a724-f122-4b07-90b2-061c0e7b460f/m126509-0001_drp-upright-bba-with-shadow.png?auto=format&q=75&w=3840"

    },
    {
      productid: 5,
      productname: "Rolex Pearlmaster",
      price: 15000,
      qty: 1,
      description: "Pearlmaster ",
      created_date:  new Date("2026-05-10"),
      categoryname:  "Women Watches",
      get amount(): number {return this.price * this.qty},
                  images:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTZSO7r6fO065iG-T1rAseIGGmx0ANYA3XkA&s"

    },
    {
      productid:6,
      productname:"Rolex Datejust",
      price:7000,
      qty:2,
      description: "Datejust",
      created_date:new Date(),
      categoryname:"Women Watches",
      get amount(): number {return this.price * this.qty},
                  images:"https://omijewelry.com/cdn/shop/files/IMG_7419.png?v=1744610377"

    }
  ];
     get filteredProducts() {
    return this.product.filter((p) => {
      const matchSearch =
        p.productname.toLowerCase().includes(this.searchText.toLowerCase()) 
        || p.productid.toString().includes(this.searchText);
      const matchCategory =
        this.selectedCategory === '' || p.categoryname === 
        this.selectedCategory;

      return matchSearch && matchCategory;
    });
   
}
 deleteproduct(id:number){
  this.seletedId=id;
  this.showDeleteModal=true;
 }
 confrimDelete(){
  this.product=this.product.filter(
      (p)=>p.productid !== this.seletedId
  );

  this.showDeleteModal=false;
  alert("Product delete successfully!");
 }
 cancelDelete(){
  this.showDeleteModal=false;
 }
 editProduct(product: any){
    const newName = prompt('Edit Product Name:', product.productname);
    if (newName !== null && newName.trim() !== '') {
      product.productname = newName;
      const newQuantity = prompt('Edit Product Quantity:', product.qty.toString());
      product.qty = newQuantity !== null && !isNaN(Number(newQuantity)) ? Number(newQuantity) : product.qty;
      const newPrice = prompt('Edit Product Price:', product.price.toString());
      product.price = newPrice !== null && !isNaN(Number(newPrice)) ? Number(newPrice) : product.price;
      const newcreated_date = prompt("Edit Product created_date:", product.created_date);
      product.created_date=newcreated_date;
  

    }else {
      alert("Product name cannot be empty. Edit canceled.");
    }
  }
}