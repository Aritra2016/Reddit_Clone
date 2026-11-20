import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {

  loginForm!: FormGroup;
  errorMessage: string = '';

  constructor(private authService: AuthService, private router: Router) {}

  ngOnInit(): void {
    this.loginForm = new FormGroup({
      username: new FormControl('', Validators.required),
      password: new FormControl('', Validators.required)
    });
  }

  login() {
    this.authService.login({
      username: this.loginForm.get('username')?.value,
      password: this.loginForm.get('password')?.value
    }).subscribe({
      next: (response) => {
        localStorage.setItem('authToken', response.authenticationToken);
        localStorage.setItem('username', response.username);
        this.router.navigateByUrl('/');
      },
      error: () => this.errorMessage = 'Invalid username or password.'
    });
  }
}
