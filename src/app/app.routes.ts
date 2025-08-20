import { Routes } from '@angular/router';

import { CompanyFormComponent } from './components/forms/company-form/company-form.component';
import { ProjectComponent } from './pages/project/project.component';
import { ProjectFormComponent } from './components/forms/project-form/project-form.component';
import { TemplateComponent } from './pages/employee/employee-page.component';
import { HomepageComponent } from './pages/home/home.component';
import { AuthComponent } from './auth/auth.component';
import { FormEmployeeComponent } from './components/forms/form-employee/form-employee.component';
import { AngularTemplateComponent } from './components/controllers/companyController/angular-template.component';
import { CompanyComponent } from './pages/company/company.component';


export const routes: Routes = [
    //company routes
    { path: '', pathMatch: 'full', redirectTo: 'login'},
    { path: 'companies/page/:page', component: CompanyComponent },
    { path: 'companies', component: AngularTemplateComponent },
    { path: 'companies/create', component: CompanyFormComponent },
    { path: 'companies/edit/:id', component: CompanyFormComponent },
    
    //project routes
    //{ path: '', redirectTo: 'projects/page/0', pathMatch: 'full' },
    { path: 'projects', component: ProjectComponent },
    { path: 'projects/create', component: ProjectFormComponent },
    { path: 'projects/edit/:id_project', component: ProjectFormComponent },
    { path: 'projects/page/:page', component: ProjectComponent },
    
    //employee routes
    { 
        path: 'employees', 
        component: TemplateComponent 
    },
    { path: 'employees/page/:page', component: TemplateComponent },
    { 
        path: 'signup', 
        component: FormEmployeeComponent 
    },

    //home
    {path: 'home', component: HomepageComponent},

    //auth
    {
        path: "login",
        component: AuthComponent
    }


];