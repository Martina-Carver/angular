import { Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { SharingDataService } from '../../services/sharing-data.service';
import { CompanyService } from '../../services/company.service';
import { Company } from '../../models/company';
import { PaginatorComponent } from '../../components/paginator/paginator.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'company',
  imports: [RouterModule, PaginatorComponent, CommonModule],
  templateUrl: './company.component.html'
})
export class CompanyComponent implements OnInit {

  title: string = 'Listado de empresas';

  companies: Company[] = [];
  paginator: any = {};

  @Input() sortOrder: { [key: string]: boolean } = {}

  selectAll: boolean = false;
  hasSelection: boolean = false;


  constructor(
    private service: CompanyService,
    private sharingData: SharingDataService,
    private router: Router,
    private route: ActivatedRoute) {
    if (this.router.getCurrentNavigation()?.extras.state) {
      this.companies = this.router.getCurrentNavigation()?.extras.state!['companies'];
      this.paginator = this.router.getCurrentNavigation()?.extras.state!['paginator'];
    }
  }

  ngOnInit(): void {
    if (this.companies == undefined || this.companies == null || this.companies.length == 0) {
      console.log('consulta findAll')
      //this.service.findAll().subscribe(companies => this.companies = companies);
      this.route.paramMap.subscribe(params => {
        const page = +(params.get('page') || '0');
        console.log(page)
        this.service.findAllPageable(page).subscribe(pageable => {
          this.companies = pageable.content as Company[];
          this.paginator = pageable;
          this.sharingData.pageCompaniesEventEmitter.emit({ companies: this.companies, paginator: this.paginator });
        });
      })
    }
  }

  // toggleSelectAll(): void {
  //   this.companies.forEach(company => {
  //     company.isSelected = this.selectAll;
  //   });
  // }

  // hasSelected(): void {
  //   if (this.companies.filter(company => company.isSelected).length === 0) {
  //     this.hasSelection = true;
  //   } else {
  //     this.hasSelection = false;
  //   }

  // }

  // isButtonDisabled(): boolean {
  //   return this.companies.filter(company => company.isSelected).length === 0;
  // }

  // checkSelection(company: Company) {
  //   return !company.isSelected;
  // }

  // sortCompanyBy(field: keyof Company): void {
  //   console.log('sortCompaniesBy', field, this.sortOrder[field]);
  //   this.sharingData.sortCompaniesEventEmitter.emit(field);
  // }

  onRemoveCompany(id: string): void {
    this.sharingData.idCompanyEventEmitter.emit(id);
  }

  onSelectedCompany(company: Company): void {
    this.router.navigate(['/companies/edit', company.id]);
  }
}
