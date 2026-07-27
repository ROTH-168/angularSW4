import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  // Object សម្រាប់ Form
  contact = {
    fullname: "",
    email: "",
    phone: "",
    message: ""
  };

  
  listcontacts: any[] = [];
  editindex: number = -1;
  saveData() {
    if (!this.contact.fullname || !this.contact.email || !this.contact.phone || !this.contact.message) {
      alert("Please input all fields!");
      return; 
    }
    if (this.editindex === -1) {
      this.listcontacts.push({
        fullname: this.contact.fullname,
        email: this.contact.email,
        phone: this.contact.phone,
        message: this.contact.message
      });
      alert("Contact added successfully!");
    } else {
      
      this.listcontacts[this.editindex] = {
        fullname: this.contact.fullname,
        email: this.contact.email,
        phone: this.contact.phone,
        message: this.contact.message
      };
      alert("Contact updated successfully!");
      this.editindex = -1; //
    }

    
    this.contact.fullname = "";
    this.contact.email = "";
    this.contact.phone = "";
    this.contact.message = "";
  }

  editData(index: number) {
    this.contact = {
      fullname: this.listcontacts[index].fullname,
      email: this.listcontacts[index].email,
      phone: this.listcontacts[index].phone,
      message: this.listcontacts[index].message
    };
    this.editindex = index;
  }
  deleteData(index: number) {
  
  const isConfirmed = confirm("Are you sure do you want to delete contact?");
  
  if (isConfirmed) {
    this.listcontacts.splice(index, 1);
    alert("Contact deleted successfully!");
  }
}
}