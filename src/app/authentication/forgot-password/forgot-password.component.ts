import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-forgot-password',
  templateUrl: './forgot-password.component.html',
  styleUrls: ['./forgot-password.component.scss']
})
export class ForgotPasswordComponent {

  forgotForm!: FormGroup;
  submitting: boolean = false;
  errorMessage: string = '';
  successMessage: string = '';
  isSendingCode: boolean = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService, public router: Router
  ) {}
  ngOnInit(): void {
    this.forgotForm = this.fb.group({
      email: ['kwilliam2023@hotmail.com', [Validators.required, Validators.email]]
    });
  }
  onSubmit() {
    
    if (this.forgotForm.valid) {
      this.errorMessage = '';

      const email = this.forgotForm.value.email;
       
      // this.isSendingCode = true;
      this.authService.forgotPassword( email )
        .subscribe ( (resp: any) => {
          
          if(resp && resp.success ){
            localStorage.setItem("recuperacion-email",email);
            console.log("Código enviado! => " + resp );
            this.isSendingCode = true;
            this.errorMessage = '';
            this.successMessage =  resp.message;

            setTimeout(() => {
              this.isSendingCode = true;
              this.router.navigate(['/code']);
            }, 1500);
          }
          else if( !resp.success && resp.error == 400 ){
             this.errorMessage = resp.message ;
              this.successMessage =  '';
          }
          else if( !resp.success && resp.error == 401 ){
             this.errorMessage = resp.message + ' enviar en: ' + resp.wait_seconds + ' segundos' ;
              this.successMessage =  '';
          }
           
      }, (err) =>{
      console.error(err);
      this.isSendingCode = false;
      this.errorMessage = 'No se puedo enviar el código ';
      this.successMessage =  '';
      })

    }
  }

}
