import { Component } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-code',
  templateUrl: './code.component.html',
  styleUrls: ['./code.component.scss']
})
export class CodeComponent {

  codeForm: FormGroup;
  error: string = '';
  email: string = '';
  public ERROR = false;

  constructor( private fb: FormBuilder, private authService: AuthService, public router: Router ) {
    this.codeForm = this.fb.group({
      code: this.fb.array(
        Array(6).fill('').map(() => this.fb.control('', [Validators.required, Validators.pattern(/^[0-9]$/) ]))
      )
    });
  }
  ngOnInit(): void {
    this.email = localStorage.getItem("recuperacion-email") || '';

    console.log(this.email)
  }

  get codeControls() {
    return (this.codeForm.get('code') as FormArray).controls;
  }

  //Armar código completo
  getCode(): string {
    return this.codeControls.map(c => c.value).join('');
  }
  get isCodeComplete(): boolean {
    // true si todos los controles del FormArray son válidos
    return (this.codeForm.get('code') as FormArray).valid;
  }

  

  onSubmit() {
    const code = this.getCode();
       
    if (code.length !== 6){
      this.error = 'Código incompleto ';
      return;
    } 
    if (!this.isCodeComplete) {
      this.error = 'Código incompleto ';
      return;
    }

    this.authService.verifyCode( this.email, code )
        .subscribe ( (resp: any) => {
          console.log("Código enviado! => " + resp );
          if(resp && resp.message ){
             this.error = '';
             localStorage.setItem("code", code);
             setTimeout(() => {
              this.router.navigate(['/change-password']);
            }, 1500);
          }
          else {
          this.error = 'Código no válido';
        }
           
      }, (err) =>{
      console.error(err);
      this.error = 'Código no válido';
      })  

  }
  moveNext(event: any, index: number) {
    const input = event.target;
    if (input.value && index < 5) {
      const next = input.parentElement.children[index + 1];
      next.focus();
    }
  }

  movePrev(event: any, index: number) {
    if (event.key === 'Backspace' && !event.target.value && index > 0) {
      const prev = event.target.parentElement.children[index - 1];
      prev.focus();
    }
  }

}
