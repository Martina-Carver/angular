import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule, RouterOutlet } from '@angular/router';
import { Company } from '../../../models/company';
import Swal from 'sweetalert2';
import { CompanyService } from '../../../services/company.service';
import { SharingDataService } from '../../../services/sharing-data.service';
import { NavbarComponent } from '../../base/navbar/navbar.component';

@Component({
    selector: 'angular-template',
    standalone: true,
    imports: [RouterOutlet],
    templateUrl: './angular-template.component.html'
})
export class AngularTemplateComponent implements OnInit {

    companies: Company[] = [];

    constructor(
        private router: Router,
        private service: CompanyService,
        private sharingData: SharingDataService,
        private route: ActivatedRoute) {
    }

    ngOnInit(): void {
        //this.service.findAll().subscribe(companies => this.companies = companies);
        this.route.paramMap.subscribe(params => {
            const page = +(params.get('page') || '0');
            this.service.findAllPageable(page).subscribe(pageable => this.companies = pageable.content as Company[]);

        })
        this.addCompany();
        this.findCompanyById();
    }

    findCompanyById() {
        this.sharingData.findCompanyByIdEventEmitter.subscribe(id => {
            const company = this.companies.find(company => company.id === id); // Comparación con string
            this.sharingData.selectCompanyEventEmitter.emit(company);
        });
    }

    addCompany() {
        this.sharingData.newCompanyEventEmitter.subscribe(company => {
            if (!company) return;

            // Si tiene ID (no vacío), es actualización
            if (company.id) {
                this.service.update(company).subscribe({
                    next: (updated) => this.showSuccess('¡Empresa actualizada!'),
                    error: (err) => this.showError(err, 'actualizar')
                });
            }
            // Si no tiene ID, es creación
            else {
                this.service.create(company).subscribe({
                    next: (created) => this.showSuccess('¡Empresa actualizada!'),
                    error: (err) => this.showError(err, 'crear')
                });
            }
        });

        this.sharingData.idCompanyEventEmitter.subscribe(id => {
            if (id) this.removeCompany(id);
        });
    }

    removeCompany(id: string): void {
        Swal.fire({
            title: "¿Seguro que quiere eliminar?",
            text: "¡La empresa será eliminada del sistema!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Sí, eliminar"
        }).then((result) => {
            if (result.isConfirmed) {
                this.service.remove(id).subscribe({
                    next: () => {
                        this.companies = this.companies.filter(c => c.id !== id);
                        this.showSuccess('Empresa eliminada');
                    },
                    error: (err) => this.showError('Error al eliminar', err)
                });
            }
        });
    }

    private showSuccess(message: string): void {
        Swal.fire({
            title: 'Éxito',
            text: message,
            icon: 'success',
            timer: 2000
        });
        this.router.navigate([''], {
            state: { companies: this.companies },
            replaceUrl: true
        });
    }

    private showError(title: string, error: any): void {
        Swal.fire({
            title,
            text: error.message,
            icon: 'error'
        });
    }
}
