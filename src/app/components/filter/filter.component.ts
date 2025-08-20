import { Component, ElementRef, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Project } from '../../models/project';
import { Company } from '../../models/company';
import { CompanyService } from '../../services/company.service';

@Component({
  selector: 'filter',
  imports: [FormsModule],
  templateUrl: './filter.component.html',
  styleUrl: './filter.component.css'
})
export class FilterComponent implements OnInit {
  filters = {
    name: '',
    description: '',
    deadlineInitial: '',
    deadlineFinal: '',
    company_id: ''
  };
  isCollapsed = false;

  @Output() filtersChanged = new EventEmitter<any>();
  @ViewChild('filterContainer') filterContainer!: ElementRef;
  companies: Company[] = [];

  constructor(private companyService: CompanyService) { }

  ngOnInit(): void {
    this.companyService.findAll().subscribe((companies) => {
      this.companies = companies;
    });
  }


  toggleCollapse(): void {
    const container = this.filterContainer.nativeElement;

    if (this.isCollapsed) {
      container.style.height = '0';
    } else {
      const scrollHeight = container.scrollHeight + 'px';
      container.style.height = scrollHeight;
    }

    this.isCollapsed = !this.isCollapsed;
  }
  applyFilters(): void {
    this.filtersChanged.emit(this.filters);
  }

  clearFilter(filterKey: keyof typeof this.filters): void {
    this.filters[filterKey] = '';
    this.applyFilters();
  }

  clearAllFilters(): void {
    this.filters = { name: '', description: '', deadlineInitial: '', deadlineFinal: '', company_id: '' };
    this.applyFilters();
  }
}
