import { Company } from '../../../models/company';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../../services/auth.service';
import { Project } from '../../../models/project';

@Component({
  selector: 'navbar',
  imports: [RouterModule],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})

export class NavbarComponent {
  @Input() companies: Company[] = [];
  @Input() paginator = {}
  @Input() projects: Project[] = [];
  @Output() toggleSidebarEvent = new EventEmitter<void>();

  constructor(private auth: AuthService){}

  toggleSidebar(): void {
    this.toggleSidebarEvent.emit();
  }

  logout() {
    
    localStorage.removeItem('token'); // Elimina el token
    
    this.auth.logout();
  }
}
