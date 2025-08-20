import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Employee } from '../models/employee';
import Swal from 'sweetalert2';
import { EmployeeService } from '../services/employee.service';
import { SharingDataService } from '../services/sharing-data.service';

@Component({
  selector: 'app-auth',
  imports: [FormsModule],
  templateUrl: './auth.component.html',
  styleUrl: './auth.component.css'
})
export class AuthComponent {

  employee: Employee;

  constructor(private service: SharingDataService){
    this.employee = new Employee();
  }

  onSubmit(){
    if(!this.employee.email || !this.employee.password){
      Swal.fire(
        "Error de validación",
        "Username y password requeridos!",
        "error"
      );
    }else{
      this.service.handlerLoginEventEmitter.emit({email: this.employee.email, password: this.employee.password })
    }
  }
}


