import { Component, NgModule } from '@angular/core';
import { ConversationService } from '../services/conversation/conversation.service';
import { Router } from '@angular/router';
import { Section } from 'src/app/models/Section';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-exchange',
  templateUrl: './exchange.component.html',
  styleUrls: ['./exchange.component.scss']
})

export class ExchangeComponent {


  idPlan: number = 1; // ESTO SE OBTENDRA DE LA ELLECION DEL PLAN
  plan : any = [];
  sections: Section[] = [];

  sectionActual: Section | null = null;
  questions: any = [];
  answers: string[] = [];

   reply : string = "";

  constructor(
    private conversationService: ConversationService,
    private router: Router
  ) {

    this.conversationService.obtienerDataPlan( this.idPlan ).subscribe ({
      next: (resp: any) => {
      this.plan = resp;
      this.sections = (resp.data.sections ?? []).slice(0, -2);

      this.sectionActual = this.sections.find(s => s.progress == null) ?? null;
      this.questions = this.sectionActual?.questions;

      console.log('Section => ',  this.sectionActual );
      console.log(resp);

      },
      error: (err: any) => {
        console.error(err);
      },
      complete: () => {
        console.log('Completado');
      }
  
    })  
  }
  validarRespuestasDeInputs(): boolean {
    if (!this.sectionActual?.questions) {
      return false;
    }

    return this.sectionActual.questions.every((_, i) =>
      this.answers[i] && this.answers[i].trim().length > 0
    );
  }
  enviarRespuestas() {
    console.log('Respuestas enviadas:', this.answers);

    if( !this.validarRespuestasDeInputs() ){ return }

    // aquí puedes armar el payload
    const payload =  { 
        plan: this.plan.data.name,
        title: this.sectionActual?.title,
        description: this.sectionActual?.description,
        responses:this.sectionActual?.questions?.map((q, i) => ({
        question: q.text,
        answer: this.answers[i] || ''
      })) ?? []
    };

    console.log('Payload:', payload);

     this.conversationService.enviarContextoRespuestas( payload ).subscribe ({
      next: (resp: any) => {
      console.log(resp);
      this.reply = resp.reply ;
      },
      error: (err: any) => {
        console.error(err);
      },
      complete: () => {
        console.log('Completado');
      }
   
    })  
  }


  onSubmit() { // pago realizado con exito 

    this.conversationService.obtienerDataPlan( this.idPlan ).subscribe ({
      next: (resp: any) => {
      console.log(resp);
      this.sections = resp.sections.slice(1) ;
      },
      error: (err: any) => {
        console.error(err);
      },
      complete: () => {
        console.log('Completado');
      }
   
    })  
  }

}
