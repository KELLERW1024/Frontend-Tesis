import { Component, NgModule } from '@angular/core';
import { ConversationService } from '../services/conversation/conversation.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Section } from 'src/app/models/Section';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-exchange',
  templateUrl: './exchange.component.html',
  styleUrls: ['./exchange.component.scss']
})

export class ExchangeComponent {


  idPlan!: number; // ESTO SE OBTENDRA DE LA ELLECION DEL PLAN
  idConversation!: number; 
  plan : any = [];
  sections: Section[] = [];

  sectionActual: Section | null = null;
  questions: any = [];
  answers: string[] = [];

   reply : string = "";

  constructor(
    private conversationService: ConversationService,
    private router: Router , 
    private route: ActivatedRoute
  ) {}
  //======================================================================INIT =================================
  ngOnInit() {
    this.route.params.subscribe(params => {
      this.idPlan = params['idplan'];
      console.log(this.idPlan);
    });

    this.addConversation();
    this.obtenerSectionPlan();
  }

  addConversation(){
    this.conversationService.startConversation( this.idPlan ).subscribe ({
      next: (resp: any) => {

        this.idPlan = resp.subscription_id;
        this.idConversation = resp.conversation_id;

        console.log('DATA START => ',  resp );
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

  obtenerSectionPlan(){
    this.conversationService.obtienerDataPlan( this.idPlan ).subscribe ({
      next: (resp: any) => {
      this.plan = resp;
      this.sections = resp.data.sections ;
      console.log('SectionS => ',  this.sections);

      this.sectionActual = this.sections.find(s => s.progress == null) ?? null; // Se verifica donde este null en => conversation_section_progress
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

  conversationPayloadResponse() {
    console.log('Respuestas enviadas:', this.answers);

    if( !this.validarRespuestasDeInputs() ){ return }

    // aquí puedes armar el payload
    const payload =  { 
        idPlan : this.idPlan ,
        idSection : this.sectionActual?.id ,
        idConversation : this.idConversation ,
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

  guardarRespuesta(){

    //FORMATO 
    const payload =  { 
        idPlan : this.idPlan ,
        idConversation: this.idConversation ,
        idSection: this.sectionActual?.id , 
        reply: this.reply
    }

    this.conversationService.guardarRespuestas( payload ).subscribe ({
      next: (resp: any) => {
      console.log(resp);
      this.obtenerSectionPlan();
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
