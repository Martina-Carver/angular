import { Component } from '@angular/core';
import { HomeComponent } from './components/base.component';
import { BaseloginComponent } from "./components/baselogin/baselogin.component";
import { AuthService } from './services/auth.service';
import { FooterComponent } from './components/base/footer/footer.component';




@Component({
  selector: 'app-root',
  imports: [BaseloginComponent, HomeComponent],
  templateUrl: './app.component.html',
})
export class AppComponent {
  isLoggedIn: boolean = false; 
  isCheckingAuth: boolean = true; 

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    this.authService.isLoggedIn().subscribe(status => {
      this.isLoggedIn = status;
      this.isCheckingAuth = false; 
    });
  }
}
