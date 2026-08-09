import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

const httpOptions = {
  headers: new HttpHeaders({ 
    'Content-Type': 'application/json' })
};

const API_URL = 'http://localhost:8080/api/Employees/';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  constructor(private http: HttpClient) { }

  getEmployees(): Observable<any> {
    return this.http.get(API_URL + 'all');
  }

  getMyEmployees(name:String): Observable<any> {
    return this.http.get(API_URL + 'me/'+name);
  }

  addEmployee(employee,id): Observable<any> {
    return this.http.post(API_URL + 'add',{
      name:employee.name,
      email:employee.email,
      jobTitle:employee.jobTitle,
      phone:employee.phone,
      imageUrl:employee.imageUrl,
      description:employee.description,
      user:{id},
    }, httpOptions);
  }

  deleteEmployee(id : any): Observable<void>{
    return this.http.delete<void>(API_URL+'delete/'+id)
  } 

  getEmployeeById(id:any) :  Observable<any>{
    return this.http.get(API_URL+'Employee/'+id)
  }

  rechEmployee(mc:string):Observable<any>{
    return this.http.get(API_URL+'getemployee/'+mc)
  }

}
