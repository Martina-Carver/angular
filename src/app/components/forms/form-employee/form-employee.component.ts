import { ChangeDetectorRef, Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Employee } from '../../../models/employee';
import { Project } from '../../../models/project';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { SharingDataService } from '../../../services/sharing-data.service';

@Component({
  selector: 'app-form-employee',
  standalone: true,
  imports: [FormsModule, CommonModule, MatFormFieldModule, MatSelectModule],
  templateUrl: './form-employee.component.html',
  styleUrl: './form-employee.component.css'
})
export class FormEmployeeComponent implements OnInit {
  @Input() employee: Employee;
  @Input() projects: Project[];

  errors: any = {}
  isSubmitting = false;
  
  
  constructor(private service: SharingDataService,
    private cdr: ChangeDetectorRef
  ) {
    this.employee = new Employee();
    this.projects = [];
  }
  ngOnInit(): void {
    this.service.errorsEmployeesFormEventemitter.subscribe(errors =>
      {
      const mappedErrors = this.mapErrors(errors);
      console.log("Errores mapeados:", mappedErrors); // Aquí puedes ver la estructura mapeada
      this.errors = mappedErrors;
      this.cdr.detectChanges();
  });
  }

  onClose(employeeForm: NgForm): void {
    this.service.openEventEmitter.emit();
    
  }

  onSubmit(employeeForm: NgForm): void {
    
      
    if(this.employee.id != ""){
      this.service.updateEmployeeEventEmitter.emit(this.employee);
    }else{
      console.log("Emito desde FormEmployee" + this.employee);
      this.service.saveEmployeeEventEmitter.emit(this.employee);
    }
    
    this.employee = new Employee();
    employeeForm.resetForm();
    employeeForm.reset();
    
  }

  private mapErrors(errorsResponse: any): any {
    let errorsMapped: any = {};
  
    // Verificar que errorsResponse tenga una propiedad "errors" y que sea un array
    if (errorsResponse && Array.isArray(errorsResponse.errors)) {
      errorsResponse.errors.forEach((errorObj: any) => {
        const errorCode = errorObj.errorCode;
  
        if (errorCode && errorCode.startsWith("error.")) {
          const field = errorCode.split(".")[1]; // Extraemos el nombre del campo desde errorCode, ej: "email"
          
          // Si aún no existe un array para este campo, lo inicializamos
          if (!errorsMapped[field]) {
            errorsMapped[field] = [];
          }
  
          // Agregamos el mensaje al array correspondiente
          errorsMapped[field].push(errorObj.message);
        }
      });
    }
  
    return errorsMapped;
  }
  
  
  
  
  
  
}
