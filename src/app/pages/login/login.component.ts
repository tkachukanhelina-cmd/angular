import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule,  FormGroup,FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl:'./login.component.html',
  styleUrl:'./login.component.css'
})
export class LoginComponent {
  error = false;
  form: FormGroup; // ← оголошуємо змінну, але не ініціалізуємо тут

  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private router: Router
  ) {
    // ✅ Ініціалізуємо форму всередині конструктора
    this.form = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required],
    });
  }

  submit() {
    const { username, password } = this.form.value;
    if (this.auth.login(username ?? '', password ?? '')) {
      this.error = false;
      this.router.navigate(['/profile']);
    } else {
      this.error = true;
    }
  }
}

