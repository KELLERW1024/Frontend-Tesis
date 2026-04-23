import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  loginForm!: FormGroup;
  errorMessage: string = '';

  constructor( private fb: FormBuilder, private router: Router, private authService: AuthService, 
  ) { 
      this.loginForm = this.fb.group({
        email: ['kwilliam2023@hotmail.com', [Validators.required, Validators.email]],
        password: ['12345678', [Validators.required]]
      });
  }

  onSubmit() { 
          //this.router.navigate(['/dashboard-info']);

    if (this.loginForm.invalid) return;
    this.authService.login(this.loginForm.value).subscribe({
      next: (res : any) => {
        if( res && res.access_token ){
          this.errorMessage = '';
          this.router.navigate(['/dashboard-info']);
        }else {
          this.errorMessage = 'Login fallido: respuesta inválida';
        }
        
      },
      error: (err) => {
        this.errorMessage = 'Correo o contraseña incorrectos';
      },
    });
  }
}
