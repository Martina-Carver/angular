import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Employee } from '../../../models/employee';
import { FormsModule } from '@angular/forms';
import { SharingDataService } from '../../../services/sharing-data.service';
import { ActivatedRoute } from '@angular/router';
import { EmployeeService } from '../../../services/employee.service';

@Component({
  selector: 'app-employee',
  imports: [FormsModule],
  templateUrl: './employee.component.html',
  styleUrl: './employee.component.css'

})
export class EmployeeComponent{

  @Input() employees: Employee[] = [];
  @Input() sortOrder: { [key: string]: boolean } = {}
  
  selectAll: boolean = false; 
  hasSelection: boolean = false;
  

  constructor(private sharingService: SharingDataService,
  ) { }

 

  toggleSelectAll():void{
    this.employees.forEach(employee => {
      employee.isSelected = this.selectAll;
    });
  }

  hasSelected():void{
    if (this.employees.filter(employee => employee.isSelected).length === 0){
      this.hasSelection = true;
    }else{
      this.hasSelection = false;
    }

  }

  isButtonDisabled():boolean{
    return this.employees.filter(employee => employee.isSelected).length === 0;
  }

  checkSelection(employee: Employee) {
    return !employee.isSelected;
  }
 

  deleteAllSelected():void{
    const selectedEmployees = this.employees.filter(employee => employee.isSelected);
    this.sharingService.deleteAllSelectedEventEmitter.emit(selectedEmployees);
    // Para cada empleado seleccionado, eliminamos desde la base de datos
  }

  deleteRowSelected(employee: Employee):void{
    this.sharingService.deleteEmployeeEventEmitter.emit(employee);
    
  }

  onSelectedEmployee(employee: Employee):void{
    this.sharingService.selectedEmployeeEventEmitter.emit(employee);
    this.sharingService.openEventEmitter.emit();
  }

  sortEmployeesBy(field: keyof Employee): void {
    console.log('sortEmployeesBy', field, this.sortOrder[field]);
    this.sharingService.sortEmployeesEventEmitter.emit(field);
  }

  


}
