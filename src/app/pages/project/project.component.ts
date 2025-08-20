// project.component.ts
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Project } from '../../models/project';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ProjectService } from '../../services/project.service';
import { SharingDataService } from '../../services/sharing-data.service';
import { FilterComponent } from "../../components/filter/filter.component";
import { PaginatorComponent } from '../../components/paginator/paginator.component';
import { CommonModule } from '@angular/common';
import { ProjectsFilterPipe } from '../../pipes/projects-filter.pipe';
import { Company } from '../../models/company';
import { CompanyService } from '../../services/company.service';

@Component({
  selector: 'project',
  imports: [RouterModule, FilterComponent, PaginatorComponent, CommonModule, ProjectsFilterPipe],
  templateUrl: './project.component.html',
  styleUrl: './project.component.css'
})
export class ProjectComponent implements OnInit {
  projects: Project[] = [];
  company: Company[] = [];
  title: string = 'Lista de Projectos';
  currentSortField: string = '';
  isAscending: boolean = true;
  paginator: any = {};
  filters: any = {};
  @Input() sortOrder: { [key: string]: boolean } = {}
  @Output() sortProjectsEventEmitter = new EventEmitter();

  constructor(
    private sharingData: SharingDataService,
    private service: ProjectService,
    private companyService: CompanyService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    if (this.router.getCurrentNavigation()?.extras.state) {
      this.projects = this.router.getCurrentNavigation()?.extras.state!['projects'];
      this.paginator = this.router.getCurrentNavigation()?.extras.state!['paginator'];
    }
  }

  ngOnInit(): void {
    this.companyService.findAll().subscribe((companies) => {
      this.company = companies;
    });

    this.service.findAll().subscribe((projects) => {
      this.projects = projects.map((project) => {
        const company = this.company.find((c) => c.id === project.company_id);
        return {
          ...project,
          companyName: company ? company.name : 'Empresa no encontrada'
        };
      });
    });
    if (!this.projects || this.projects.length === 0) {
      this.route.paramMap.subscribe(params => {
        const page = +(params.get('page') || '0');
        this.service.findAllPageable(page).subscribe(pageable => {
          this.projects = pageable.content as Project[];
          this.paginator = pageable;
          this.sharingData.pageProjectEventEmitter.emit({
            projects: this.projects,
            paginator: this.paginator
          });
        });
      });
    }
  }
  loadProjects(): void {
    this.service.findAll().subscribe((projects: Project[]) => {
      this.projects = projects;
    });
  }

  sortProjectsBy(field: keyof Project): void {
    console.log('sortProject ' + field);
    // Alternar el orden de clasificación para el campo seleccionado
    this.sortOrder[field] = !this.sortOrder[field];

    // Restablecer el orden de los demás campos
    for (const key in this.sortOrder) {
      if (key !== field) {
        this.sortOrder[key] = false;
      }
    }

    // Ordenar la lista de proyectos
    this.projects.sort((a, b) => {
      const valueA = this.getFieldValue(a, field);
      const valueB = this.getFieldValue(b, field);

      console.log('sortProject ' + valueA + ' ' + valueB);

      return this.sortOrder[field]
        ? valueA.localeCompare(valueB) // Orden ascendente (A-Z)
        : valueB.localeCompare(valueA); // Orden descendente (Z-A)
    });
  }

  getFieldValue(project: Project, field: keyof Project): string {
    // Manejar campos anidados como "company.name"
    if (field === 'company') {
      return project.company_id || '';
    }
    return project[field] as string || '';
  }
  onFiltersChanged(filters: any): void {
    this.filters = { ...filters };
  }

  onRemoveProject(id_project: string): void {
    console.log('Emitiendo evento para eliminar proyecto con ID:', id_project);
    this.sharingData.id_projectEventEmitter.emit(id_project);
  }

  onSelectedProject(project: Project): void {
    this.router.navigate(['/projects/edit', project.id_project], { state: { project } });
  }
}