import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from './auth.service';
import { catchError, EMPTY, of } from 'rxjs';

@Component({
  selector: 'app-auth',
  templateUrl: './auth.component.html',
  styleUrl: './auth.component.scss',
})
export class AuthComponent {
  form: FormGroup;
  loading = false;
  submitted = false;
  errorMessage: any;

  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    private authService: AuthService
  ) {
    this.form = this.formBuilder.group({
      email: ['', Validators.required],
      password: ['', [Validators.required, Validators.minLength(5)]],
    });
  }
  login() {
    // this.submitted = true; // only when registering 
    if (this.form.invalid) return;

    this.loading = true;
    debugger;
    this.authService
      .loginUser(this.form.get('email').value, this.form.get('password').value)
      .pipe(
        catchError((error) => {
          console.error('Login failed:', error);
          this.errorMessage =
            error.error?.message ||
            'User does not exist or invalid credentials';
          return EMPTY;
        })
      )
      .subscribe(() => {
        this.router.navigate(['/dashboard']);
      });
  }

  logout() {
    this.authService.logout().subscribe(() => {
      this.router.navigate(['/login']);
    });
  }
}
