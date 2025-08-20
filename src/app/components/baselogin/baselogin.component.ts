import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { SharingDataService } from '../../services/sharing-data.service';
import { AuthService } from '../../services/auth.service';
import Swal from 'sweetalert2';
import { Employee } from '../../models/employee';
import { EmployeeService } from '../../services/employee.service';

@Component({
  selector: 'app-baselogin',
  imports: [RouterModule],
  templateUrl: './baselogin.component.html',
  styleUrl: './baselogin.component.css'
})
export class BaseloginComponent implements OnInit{

  employees: Employee[];

  constructor(private service: SharingDataService,
    private authService: AuthService,
    private employeeService: EmployeeService,
    private router: Router
  ){
    this.employees = []
  }

  ngOnInit(): void {
    this.handlerLogin();
    this.employeeService.findAll().subscribe(employees => {
      this.employees = employees;
    });

    this.service.saveEmployeeEventEmitter.subscribe(employee => {
      console.log("Empleado recibido en BaseloginComponent:", employee);
      this.employeeService.create(employee).subscribe({
          next: employeenew => {
            console.log(employee)
            this.employees = [... this.employees, {...employeenew}];
            Swal.fire({
              title: "Registrado Correctamente",
              icon: "success",
            });
              this.router.navigate(['/login']);

          },
          error: (err) => {
            console.log(err.error)
            this.service.errorsEmployeesFormEventemitter.emit(err.error)
          }
      });
  });
    
    
  }

  handlerLogin(){
    this.service.handlerLoginEventEmitter.subscribe(({email, password}) => {
      console.log(email + " " + password)
      this.authService.loginEmployee({email, password}).subscribe({
        next: response => {
          if(response.token){
           
            this.authService.saveToken(response.token);
           }
        },
        error: error => {
          if(error.status == 401){
            Swal.fire(
              "Error en el login",
              error.error.message, 
              "error"
            )
          }else{
            throw error;
          }
        }
      })
    })
  }

 

}


