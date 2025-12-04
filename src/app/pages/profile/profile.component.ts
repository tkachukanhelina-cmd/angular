import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule,Router} from '@angular/router';


@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl:'./profile.component.html', 
  styleUrl:'./profile.component.css'
})
export class ProfileComponent {
  username = 'angelina';
  lastLogin: string;
  status = 'Авторизована';

  constructor(private router: Router) {
    const today = new Date();
    this.lastLogin = today.toLocaleDateString('uk-UA');
  }

  logout() {
    this.router.navigate(['/login']);
  }
}