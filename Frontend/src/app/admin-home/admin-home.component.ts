import { Component, OnInit } from '@angular/core';
import { UserService } from '../_services/user.service';
import { EmployeeService } from '../_services/employee.service';
import { AdminService } from '../_services/admin.service';

@Component({
  selector: 'app-admin-home',
  templateUrl: './admin-home.component.html',
  styleUrls: ['./admin-home.component.css']
})
export class AdminHomeComponent implements OnInit {

  content: string;
  employees : any ;

  constructor(private userService: UserService, private EmployeeService: EmployeeService, private Adminservice : AdminService) { }

  ngOnInit(): void {
    this.userService.getPublicContent().subscribe(
      data => {
        this.content = data;
      },
      err => {
        this.content = JSON.parse(err.error).message;
      }
    );
    this.EmployeeService.getEmployees().subscribe((data)=>{
      console.log(data);
      this.employees=data;
    })
  }

  delete(id:number){
    this.EmployeeService.deleteEmployee(id).subscribe(()=>{
      this.EmployeeService.getEmployees().subscribe((data)=>{
        this.employees=data;
      })
    }
    )
  }
  
  accept(id:number){
    this.Adminservice.acceptEmployee(id).subscribe(()=>{
      this.EmployeeService.getEmployees().subscribe((data)=>{
        this.employees=data;
      })
    }
    )
  }

}
