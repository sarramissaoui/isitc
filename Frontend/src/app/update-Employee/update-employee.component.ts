import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { EmployeeService } from '../_services/employee.service';
import { TokenStorageService } from '../_services/token-storage.service';

@Component({
  selector: 'app-update-employee',
  templateUrl: './update-Employee.component.html',
  styleUrls: ['./update-employee.component.css']
})
export class UpdateEmployeeComponent implements OnInit {
  id: any;
  currentUser: any;
  Employee: any;
  isAdded = false;

  constructor(private token: TokenStorageService ,private ar: ActivatedRoute ,private router : Router, private service : EmployeeService ) { }

  ngOnInit(): void {
    this.id=this.ar.snapshot.params.id;
    this.currentUser = this.token.getUser();
    console.log(this.id);
    this.service.getEmployeeById(this.id).subscribe(data=>{
      this.Employee=data
      console.log(data)
    });
  }

  modifier(){
    this.service.addEmployee(this.Employee,this.currentUser.id).subscribe(()=>{
      this.isAdded=true;
      this.service.deleteEmployee(this.id).subscribe(()=>{
        this.router.navigate(['/profile'])
      })
    })
}

}
