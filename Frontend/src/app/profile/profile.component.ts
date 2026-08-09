import { Component, OnInit } from '@angular/core';
import { EmployeeService } from '../_services/employee.service';
import { TokenStorageService } from '../_services/token-storage.service';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {

  employees :any;
  currentUser: any;

  constructor(private token: TokenStorageService,private service:EmployeeService) { }

  ngOnInit(): void {
    this.currentUser = this.token.getUser();
    console.log(this.currentUser)
    this.service.getMyEmployees(this.currentUser.username).subscribe((data)=>{
      this.employees=data;
    });
  }

  delete(id:number){
    this.service.deleteEmployee(id).subscribe(()=>{
      this.service.getMyEmployees(this.currentUser.username).subscribe((data)=>{
        this.employees=data;
      });
    }
    )
  }

}
