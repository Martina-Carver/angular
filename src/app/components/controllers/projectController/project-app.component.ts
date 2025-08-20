import { Component, OnInit } from '@angular/core';
import { Project } from '../../../models/project';
import { ProjectService } from '../../../services/project.service';
import Swal from 'sweetalert2';
import { ActivatedRoute, Router, RouterOutlet } from '@angular/router';
import { SharingDataService } from '../../../services/sharing-data.service';
import { take } from 'rxjs';

@Component({
  selector: 'project-app',
  imports: [RouterOutlet],
  templateUrl: './project-app.component.html',
  styleUrl: './project-app.component.css'
})
export class ProjectAppComponent implements OnInit {

  projects: Project[] = [];
  paginator: any = {};
  sortOrder: { [key: string]: boolean } = {
    name: false,
    description: false,
    deadline: false,
    company: false
  };
  constructor(
    private router: Router,
    private service: ProjectService,
    private sharingData: SharingDataService,
    private route: ActivatedRoute
  ) {
  }
  ngOnInit(): void {
    console.log('ProjectAppComponent inicializado'); // Depuración
    // this.addProject();
    this.removeProject();
    this.findProjectById_project();
    this.pageProjectEvent();
  }
  sortProjectsBy(field: keyof Project): void {
    this.sortOrder[field] = !this.sortOrder[field]; // Cambia el orden cada vez que se llama
    for (const key in this.sortOrder) {
      if (key !== field) {
        this.sortOrder[key] = false; // Restablece el orden de los demás campos
      }
    }

    this.projects.sort((a, b) => {
      const valueA = this.getFieldValue(a, field);
      const valueB = this.getFieldValue(b, field);

      return this.sortOrder[field]
        ? valueA.localeCompare(valueB) // A-Z
        : valueB.localeCompare(valueA); // Z-A
    });
  }

  getFieldValue(projects: Project, field: keyof Project): string {
    return field === 'company' ? projects.company!.id : projects[field] as string;
  }

  pageProjectEvent() {
    this.sharingData.pageProjectEventEmitter.subscribe(pageable => {
      this.projects = pageable.projects
      this.paginator = pageable.paginator
    })
  }


  findProjectById_project() {
    this.sharingData.findProjectById_projectEventEmitter.subscribe(id_project => {
      const project = this.projects.find(project => project.id_project == id_project);
      if (project) {
        this.sharingData.selectedProjectEventEmitter.emit(project); // Emitir el proyecto encontrado
      }
    });
  }

  // addProject() {
  //   this.sharingData.newProjectEventEmitter.subscribe(project => {
  //     if (project.id_project != null) {
  //       console.log("Editar proyecto:", project);
  //       this.service.update(project).subscribe(projectUpdated => {
  //         this.projects = this.projects.map(p => (p.id_project === projectUpdated.id_project) ? projectUpdated : p);
  //         Swal.fire({
  //           icon: 'success',
  //           title: 'Proyecto actualizado',
  //           showConfirmButton: false,
  //           timer: 1500
  //         });
  //       });
  //     } else {
  //       console.log("Crear proyecto:", project);
  //       this.service.create(project).subscribe(projectNew => {
  //         this.projects = [...this.projects, projectNew];
  //         Swal.fire({
  //           icon: 'success',
  //           title: 'Proyecto creado',
  //           showConfirmButton: false,
  //           timer: 1500
  //         });
  //       });
  //     }
  //   });
  // }
  removeProject(): void {
    console.log('Removing project')
    this.sharingData.id_projectEventEmitter.subscribe(id_project => {
      Swal.fire({
        title: "Estas seguro?",
        text: "Esta acción es irreversible!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Si, eliminar!",
        cancelButtonText: "Cancelar"
      }).then((result) => {
        if (result.isConfirmed) {
          this.service.delete(id_project).subscribe();
          this.projects = this.projects.filter(project => project.id_project != id_project);
          this.router.navigate(['/projects/create'], { skipLocationChange: true }).then(() => {
            this.router.navigate(['/projects'], {
              state: {
                projects: this.projects,
                paginator: this.paginator
              }
            });
          });
          Swal.fire({
            title: "Eliminado!",
            text: "Tu proyecto se ha eliminado correctamente.",
            icon: "success",
            showConfirmButton: false,
            timer: 1500
          });
          this.projects = this.projects.filter(project => project.id_project != id_project);
        }
      });
    });
  }
}



