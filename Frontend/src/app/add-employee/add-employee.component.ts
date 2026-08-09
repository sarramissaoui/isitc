import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { EmployeeService } from '../_services/employee.service';
import { TokenStorageService } from '../_services/token-storage.service';

@Component({
  selector: 'app-add-annonce',
  templateUrl: './add-employee.component.html',
  styleUrls: ['./add-employee.component.css']
})
export class AddEmployeeComponent implements OnInit {
  currentUser: any;
  isAdded = false;

  constructor(private token: TokenStorageService , private service:EmployeeService) { }

  ngOnInit(): void {
    this.currentUser = this.token.getUser();
  }

  ajouter(f:NgForm){
    console.log(f.value.name)
    console.log(f.value.email)
    console.log(f.value.jobTitle)
    console.log(f.value.phone)
    console.log(f.value.imageUrl)
    console.log(f.value.description)
    this.service.addEmployee(f.value,this.currentUser.id).subscribe(()=>{
      this.isAdded=true;
    });
  }

}
