import { Component, OnInit } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Project } from '../../../models/project';
import { SharingDataService } from '../../../services/sharing-data.service';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { Company } from '../../../models/company';
import { CompanyService } from '../../../services/company.service';
import { ProjectService } from '../../../services/project.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'project-form',
  imports: [FormsModule, RouterModule],
  templateUrl: './project-form.component.html',
  styleUrl: './project-form.component.css'
})
export class ProjectFormComponent implements OnInit {

  project: Project; // Objeto del proyecto que se está creando/editando
  companies: Company[] = []; // Lista de empresas disponibles para seleccionar
  today: string = '';

  constructor(
    private route: ActivatedRoute,
    private sharingData: SharingDataService,
    private companyService: CompanyService, // Servicio para obtener las empresas
    private service: ProjectService, // Servicio para crear/editar proyectos
    private router: Router // Para redirigir después de guardar
  ) {
    this.project = new Project();
  }

  ngOnInit(): void {
    this.today = new Date().toISOString().split('T')[0];
    // Cargar la lista de empresas al inicializar el componente
    this.companyService.findAll().subscribe((companies) => {
      this.companies = companies;
    });

    // Suscribirse al evento para cargar un proyecto seleccionado
    this.sharingData.selectedProjectEventEmitter.subscribe(project => {
      this.project = project;
      console.log('Proyecto cargado para edición:', this.project);
    });

    // Obtener el ID del proyecto desde la URL (si existe)
    this.route.paramMap.subscribe(params => {
      const id_project = params.get('id_project');
      if (id_project) {
        this.sharingData.findProjectById_projectEventEmitter.emit(id_project);
      }
    });
  }

  onSubmit(projectForm: NgForm): void {
    // Validar que se haya seleccionado una empresa
    if (!this.project.company_id) {
      return;
    }

    // Construir el objeto que se enviará al backend
    const projectToSend = {
      id_project: this.project.id_project,
      name: this.project.name,
      deadline: new Date(this.project.deadline).toISOString().split('T')[0], // Convertir a formato YYYY-MM-DD
      description: this.project.description,
      company: {
        id: this.project.company_id // Usar el company_id para construir el objeto company
      }
    };

    console.log('Proyecto enviado al backend:', projectToSend);

    if (this.project.id_project) {
      // Actualizar proyecto existente
      this.service.update(projectToSend).subscribe({
        next: (updatedProject) => {
          console.log('Proyecto actualizado:', updatedProject);
          this.router.navigate(['/projects']);
        },
        error: (err) => console.error('Error al actualizar el proyecto:', err)
      });
    } else {
      // Crear nuevo proyecto
      this.service.create(projectToSend).subscribe({
        next: () => {
          Swal.fire({
            icon: 'success',
            title: 'Proyecto creado',
            showConfirmButton: false,
            timer: 1500
          }); this.router.navigate(['/projects']);
        },
        error: (err) => console.error('Error al crear el proyecto:', err)
      });
    }

    // Reiniciar el formulario
    projectForm.reset();
    projectForm.resetForm();
  }

  onClear(projectForm: NgForm): void {
    // Reiniciar el objeto del proyecto y el formulario
    this.project = new Project();
    projectForm.reset();
    projectForm.resetForm();
  }
}