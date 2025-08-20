import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule, RouterOutlet } from '@angular/router';
import { NavbarComponent } from './base/navbar/navbar.component';
import { SideNavComponent } from './base/side-nav/side-nav.component';
import { FooterComponent } from './base/footer/footer.component';
import { Project } from '../models/project';
import { ProjectService } from '../services/project.service';
import { SharingDataService } from '../services/sharing-data.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-home',
  imports: [RouterModule, NavbarComponent, SideNavComponent, FooterComponent],
  templateUrl: './base.component.html',
  styleUrl: './base.component.css'
})
export class HomeComponent implements OnInit {
  constructor(
    private router: Router,
    private service: ProjectService,
    private sharingData: SharingDataService,
  ) {
  }
  ngOnInit(): void {
    // this.addProject();
    this.removeProject();
    this.findProjectById_project();
    this.pageProjectEvent();
  }
  isSidebarOpen = true;
  projects: Project[] = [];
  paginator: any = {};

  toggleSidebar(): void {
    this.isSidebarOpen = !this.isSidebarOpen;
  }

  onSidebarToggled(isOpen: boolean): void {
    this.isSidebarOpen = isOpen;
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
        this.sharingData.selectedProjectEventEmitter.emit(project);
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
