import { Component, OnInit } from '@angular/core';
import { Employee } from '../../models/employee';
import { EmployeeService } from '../../services/employee.service';
import { Project } from '../../models/project';
import { FormEmployeeComponent } from '../../components/forms/form-employee/form-employee.component';
import { CommonModule } from '@angular/common';
import { ProjectService } from '../../services/project.service';
import { SharingDataService } from '../../services/sharing-data.service';
import { EmployeeComponent } from "../../components/controllers/employeeController/employee.component";
import { ActivatedRoute, Router } from '@angular/router';
import Swal from 'sweetalert2';
import { PaginatorComponent } from "../../components/paginator/paginator.component";
import { forkJoin } from 'rxjs';

@Component({
  selector: 'app-template',
  standalone: true,
  imports: [CommonModule, FormEmployeeComponent, EmployeeComponent, PaginatorComponent],
  templateUrl: './employee-page.component.html',
  styleUrls: ['./employee-page.component.css']
})
export class TemplateComponent implements OnInit {

  employees: Employee[] = [];
  employeeSelected: Employee;
  projects: Project[] = [];
  isOpen: boolean = false;
  isOpenSidebar: boolean = false;
  collapsed = true;
  sortOrder: { [key: string]: boolean } = {
    name: false,
    lastname: false,
    email: false,
    project: false
  };
  paginator: any ={};
  currentPage: number = 0;


  constructor(private service: EmployeeService,
    private serviceProject: ProjectService,
    private sharingService: SharingDataService,
    private route: ActivatedRoute,
  private router: Router) 
  {
    this.employeeSelected = new Employee();
  }


  ngOnInit(): void {
    /*this.service.findAll().subscribe(employees => {
      this.employees = employees;
    });*/
    this.loadPageData();
    
    this.serviceProject.findAll().subscribe(projects => {
      this.projects = projects;
    });
    this.setOpen();
    this.update();
    this.setSelectedEmployee();
    this.sortEmployeesBy();
    this.deleteEmployee();
    this.deleteAllEmployees();
  }

  loadPageData(): void {
    this.route.paramMap.subscribe(params => {
      const page = +(params.get('page') || '0');
      this.currentPage = page;
      
      this.service.findAllPageable(page).subscribe(
        pageable => {
          if (page >= pageable.totalPages || page < 0) {
            // Corregido aquí
            this.router.navigate(['/employees/page', pageable.totalPages - 1]);
            return;
          }
          this.employees = pageable.content as Employee[];
          this.paginator = pageable;
        },
        error => {
          console.error('Error al cargar datos:', error);
          // Corregido aquí
          this.router.navigate(['/employees/page', 0]);
        }
      );
    });
  }

  

  setOpen(): void {
    this.sharingService.openEventEmitter.subscribe(() => {
      this.isOpen = !this.isOpen;
      if (!this.isOpen) {
        this.employeeSelected = new Employee();
      }
    });
  }

  update(){
    this.sharingService.updateEmployeeEventEmitter.subscribe(
      employee =>{

      console.log(employee.name)
      if(employee.id != ""){
        
        this.service.update(employee).subscribe({
          next: (employeeUpdated) => {
          this.employees = this.employees.map(e => e.id === employeeUpdated.id ? {...employeeUpdated} : e);
          },
          error: (err) =>{
            this.sharingService.errorsEmployeesFormEventemitter.emit(err.error)
          }
        });
      
      }
      this.employeeSelected = new Employee();
      this.isOpen = false;
    
    })
  

  }

  setOpenSidebar():void{
    this.collapsed = !this.collapsed;
    this.isOpenSidebar = !this.isOpenSidebar;
  }

  setSelectedEmployee():void{
    this.sharingService.selectedEmployeeEventEmitter.subscribe((employee: Employee) => this.employeeSelected = {...employee});
    
  }

  sortEmployeesBy(): void {
    this.sharingService.sortEmployeesEventEmitter.subscribe((field: keyof Employee) => {
      // Cambia el orden cada vez que se llama
      this.sortOrder[field] = !this.sortOrder[field]; 
  
      // Restablece el orden de los demás campos
      for (const key in this.sortOrder) {
        if (key !== field) {
          this.sortOrder[key] = false;
        }
      }
  
      // Ordena la lista de empleados
      this.employees.sort((a, b) => {
        const valueA = this.getFieldValue(a, field);
        const valueB = this.getFieldValue(b, field);

        console.log(`Comparando: "${valueA}" vs "${valueB}"`); 
  
        // Asegúrate de que los valores son strings antes de hacer la comparación
        const strValueA = String(valueA).toLowerCase();
        const strValueB = String(valueB).toLowerCase();
  
        return this.sortOrder[field]
          ? strValueA.localeCompare(strValueB) // A-Z
          : strValueB.localeCompare(strValueA); // Z-A
      });
    });
  }
  

  getFieldValue(employee: Employee, field: keyof Employee): string {
    const value = employee?.[field];  // Usa optional chaining
    if (value && typeof value === 'object' && 'name' in value) {
      return String(value.name);  // Si es un objeto 'project', retornamos su propiedad 'name'
    }
    return value != null ? String(value) : ''; 
  }

  deleteEmployee(): void {
    this.sharingService.deleteEmployeeEventEmitter.subscribe((employee: Employee) => {
      Swal.fire({
        title: "Are you sure?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, delete it!"
      }).then((result) => {
        if (result.isConfirmed) {
          this.service.delete(employee).subscribe(
            () => {
              // Verificar si la página quedará vacía después de eliminar
              const willPageBeEmpty = this.employees.length === 1 && this.currentPage > 0;
              
              // Recargar datos
              if (willPageBeEmpty) {
                this.router.navigate(['/employees/page', this.currentPage - 1]);
              } else {
                this.loadPageData();
              }
              
              Swal.fire({
                title: "Deleted!",
                text: "The employee has been deleted.",
                icon: "success"
              });
            },
            (error) => {
              console.error('Error al eliminar el empleado:', error);
              Swal.fire({
                title: "Error!",
                text: "Failed to delete employee.",
                icon: "error"
              });
            }
          );
        }
      });
    });
  }

  deleteAllEmployees(): void {
    this.sharingService.deleteAllSelectedEventEmitter.subscribe((selectedEmployees: Employee[]) => {
      if (selectedEmployees.length === 0) {
        Swal.fire({
          title: "No selection",
          text: "No employees selected for deletion",
          icon: "warning"
        });
        return;
      }
  
      Swal.fire({
        title: "Are you sure?",
        text: `You are about to delete ${selectedEmployees.length} employee(s)!`,
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, delete them!"
      }).then((result) => {
        if (result.isConfirmed) {
          // Crear array de observables para cada eliminación
          const deleteObservables = selectedEmployees.map(employee => 
            this.service.delete(employee)
          );
  
          // Ejecutar todas las eliminaciones en paralelo
          forkJoin(deleteObservables).subscribe({
            next: () => {
              // Calcular cuántos elementos quedan en la página actual
              const remainingItems = this.employees.length - selectedEmployees.length;
              
              // Determinar si necesitamos cambiar de página
              const shouldGoToPreviousPage = remainingItems <= 0 && this.currentPage > 0;
              const newPage = shouldGoToPreviousPage ? this.currentPage - 1 : this.currentPage;
  
              // Recargar los datos
              if (shouldGoToPreviousPage) {
                this.router.navigate(['/employees/page', newPage]);
              } else {
                this.loadPageData();
              }
  
              Swal.fire({
                title: "Deleted!",
                text: `${selectedEmployees.length} employee(s) have been deleted.`,
                icon: "success"
              });
            },
            error: (error) => {
              console.error('Error deleting employees:', error);
              Swal.fire({
                title: "Error!",
                text: "Some employees could not be deleted.",
                icon: "error"
              });
              // Recargar datos incluso si hubo errores
              this.loadPageData();
            }
          });
        }
      });
    });
  }
}
  


