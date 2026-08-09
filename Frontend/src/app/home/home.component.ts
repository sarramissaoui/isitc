import { Component, OnInit } from '@angular/core';
import { UserService } from '../_services/user.service';
import { EmployeeService } from '../_services/employee.service';
import { TokenStorageService } from '../_services/token-storage.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  content: string;
  employees : any ;
  employeesF: any[] = [];
  isAccepted = false;
  isLoggedIn = false;

  constructor(private tokenStorageService: TokenStorageService,private userService: UserService, private EmployeeService: EmployeeService) { }

  ngOnInit(): void {
    this.isLoggedIn = !!this.tokenStorageService.getToken();
    this.userService.getPublicContent().subscribe(
      data => {
        this.content = data;
      },
      err => {
        this.content = JSON.parse(err.error).message;
      }
    );
    this.EmployeeService.getEmployees().subscribe((data)=>{
      this.employees=data;
    })
  }

  public searchEmployee(key: string): void {
    for (const employee of this.employees) {
     
      if (employee.name.toLowerCase().indexOf(key.toLowerCase()) !== -1) {
        console.log(employee)
        this.employeesF.push(employee);
      }
    }
    this.employees =  this.employeesF;
    if ( this.employeesF.length === 0 || !key) {
      this.EmployeeService.getEmployees().subscribe(data => {
        this.employees = data;
      });
    }
  }

}
