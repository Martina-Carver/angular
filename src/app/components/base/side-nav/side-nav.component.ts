import { Component, EventEmitter, Input, Output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../../services/auth.service';


export type MenuItem ={
  icon: string;
  label: string;
  route: string;
}

@Component({
  selector: 'sidenav',
  imports: [FormsModule, RouterModule],
  templateUrl: './side-nav.component.html',
  styleUrls: ['./side-nav.component.css']
})
export class SideNavComponent {

  @Input() isSidebarOpen = true;
  @Output() sidebarToggled = new EventEmitter<boolean>();

  menuItems = signal<MenuItem[]>([
    {
      icon: "bi bi-house-fill",
      label: "Home",
      route: '/home',
    },
    {
      icon: "bi bi-card-checklist",
      label: "Projects",
      route: '/projects',
    },
    {
      icon: "fa-regular fa-folder-open",
      label: "Create project",
      route: '/projects/create',
    },
    {
      icon: "bi bi-building-fill",
      label: "Companies",
      route: '/companies',
    },
    {
      icon: "fa-solid fa-users",
      label: "Employees",
      route: '/employees',
    },
    
  ])

  constructor(private auth: AuthService,
    private router: Router
  ){

  }
  toggleSidebar(): void {
    this.isSidebarOpen = !this.isSidebarOpen;
    this.sidebarToggled.emit(this.isSidebarOpen);
  }

  

  
}