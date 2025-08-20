import { Component, OnInit } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { SharingDataService } from '../../../services/sharing-data.service';
import { ActivatedRoute } from '@angular/router';
import { CompanyService } from '../../../services/company.service';
import { Company } from '../../../models/company';

@Component({
  selector: 'company-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './company-form.component.html'
})
export class CompanyFormComponent implements OnInit {

  company: Company;
  errors: any = {};

  constructor(
    private route: ActivatedRoute,
    private sharingData: SharingDataService,
    private service: CompanyService) {
    this.company = new Company();
  }

  ngOnInit(): void {

    this.sharingData.errorsCompanyFormEventEmitter.subscribe(errors => this.errors = errors);
    this.sharingData.selectCompanyEventEmitter.subscribe(company => this.company = company);

    this.route.paramMap.subscribe(params => {
      const id: string = (params.get('id') || '0');

      if (id !== '0') {
        this.sharingData.findCompanyByIdEventEmitter.emit(id);
        // this.service.findById(id).subscribe(user => this.user = user);
      }
    });
  }

  onSubmit(userForm: NgForm): void {
    // if (userForm.valid) {
      this.sharingData.newCompanyEventEmitter.emit(this.company);
      console.log(this.company);
    // }
    // userForm.reset();
    // userForm.resetForm();
  }

  onClear(userForm: NgForm): void {
    this.company = new Company();
    userForm.reset();
    userForm.resetForm();
  }

}
