import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Params } from '@angular/router';
import { EmployeeService } from '../_services/employee.service';

@Component({
  selector: 'app-details',
  templateUrl: './details.component.html',
  styleUrls: ['./details.component.css']
})
export class DetailsComponent implements OnInit {
  employee ?: any;
  id!: number;

  constructor(private ar:ActivatedRoute,private service :EmployeeService) { }

  ngOnInit(): void {
    let id:number;
    this.ar.paramMap.subscribe((params : Params)=>{
        id=+params.get('id')
        console.log(id)
        this.service.getEmployeeById(id).subscribe((data)=>{ 
            this.employee = data;
            console.log(this.employee);
          } 
          )  
      }
    )
  }

}
