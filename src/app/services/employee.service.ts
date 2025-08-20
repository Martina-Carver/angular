import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { Employee } from '../models/employee';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  private baseUrl: string = 'http://localhost:8080/api/employees';
  private employee: Employee[] = [];

  constructor(private http: HttpClient) { }


  findAll(): Observable<Employee[]> {
    console.log(this.http.get<Employee[]>(this.baseUrl))
    return this.http.get<Employee[]>(this.baseUrl).pipe(
      map((employees: any) => employees as Employee[])
    );
  }

   findAllPageable(page: number): Observable<any> {
      return this.http.get<any>(`${this.baseUrl}/page/${page}`);
    }
  
    findById(id: string): Observable<Employee> { 
      return this.http.get<Employee>(`${this.baseUrl}/${id}`);
  }
  

  create(employee: Employee): Observable<Employee> {
    console.log("creando employee....")
    return this.http.post<Employee>(this.baseUrl, employee);
  }

  update(employee: Employee): Observable<Employee> {
    const employeeDto = {
      name: employee.name,
      lastname: employee.lastname,
      email: employee.email,
      dni: employee.dni,
      password: employee.password,
      project: employee.project
    }
    console.log(employeeDto)
    return this.http.put<Employee>(`${this.baseUrl}/${employee.id}`, employeeDto);
  }

  delete(employee: Employee): Observable<Employee> {
    return this.http.delete<Employee>(`${this.baseUrl}/${employee.id}`);
  }

}
