import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-change-password',
  templateUrl: './change-password.component.html',
  styleUrls: ['./change-password.component.scss']
})
export class ChangePasswordComponent {
   passwordForm!: FormGroup;
  email: string = '';
  errorMessage: string = '';
  successMessage: string = '';
  code: string = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.email = localStorage.getItem("recuperacion-email") || '';
    this.code = localStorage.getItem("code") || '';
    // if (!this.email) this.router.navigate(['/forgot-password']);

    this.passwordForm = this.fb.group({
      password: ['123456', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['123456', Validators.required]
    }, { validators: this.passwordMatch });
  }

  passwordMatch(group: FormGroup) {
    const pass = group.get('password')?.value;
    const confirm = group.get('confirmPassword')?.value;
    return pass === confirm ? null : { mismatch: true };
  }

  onSubmit() {
    if (this.passwordForm.invalid) return;

    const password = this.passwordForm.value.password;

    this.authService.changePassword( this.email, password, this.code )
        .subscribe ( (resp: any) => {

          console.log("respuesta! => " + resp );

          if( resp && resp.code == 200 ){           
            this.errorMessage = '';
            this.successMessage = 'Actualización  exitosa, redirigiendo...';
            localStorage.removeItem('recuperacion-email');
            localStorage.removeItem('code');
            setTimeout(() => {
              this.router.navigate(['/login']);
            }, 1500);

          }
          else if( resp && resp.code == 400  ){
            this.errorMessage = resp.message; 
            this.successMessage = ''; 

        }
        else if (resp && resp.code == 401)   {
          this.errorMessage =  resp.errors.email || resp.errors.code ;
          console.log('Registro fallido: respuesta inválida :'+ resp.errors)
        }
           
    }, (err) =>{
    console.error(err);
      if (err.error?.errors) {
        this.errorMessage = Object.values(err.error.errors).flat().join(' ');
      } 
      else {
          this.errorMessage = 'No se pudo realizar la actualización de contraseña';
      }
      console.error('Operación fallida:', err);
    })  
  }
  
}
