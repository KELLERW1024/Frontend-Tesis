import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, map, throwError } from 'rxjs';
import { AuthService } from 'src/app/authentication/services/auth.service';

import { URL_SERVICIOS } from 'src/app/config/config';

@Injectable({
  providedIn: 'root'
})
export class ConversationService {

   url = URL_SERVICIOS +"/section";

  constructor( private http: HttpClient, public authService: AuthService) { }

  
    

   obtienerDataPlan(idPlan : number ){
      // this.url 
      console.log("TOKEN: " + this.authService.token )
      let headers = new HttpHeaders({'Authorization': 'Bearer ' + this.authService.token});
      return this.http.get( this.url + "/obtenercapitulosplan" ,
        {   headers,
            params: { idPlan: idPlan } 
        });
      /*return this.http.get(this.url +"/section/obtenercapitulosplan",{ params: { idPlan: idPlan } }).pipe(
        map((auth:any) => {
          console.log(auth);
          //this.saveTokenLocalStorage(auth);
          return auth;
        }),
        catchError((error:any) => {
          console.log(error);
          return throwError(() => error);
        })
      );*/
    }

    startConversation( idPlan : number){
        let headers = new HttpHeaders({
            'Authorization': 'Bearer ' + this.authService.token
        });

        let URL = URL_SERVICIOS + "/conversation/startconversation";

        return this.http.post(URL, 
            { plan_id: idPlan }, 
            { headers: headers }
        );
    }
    enviarContextoRespuestas( data: any ){
        let headers = new HttpHeaders({'Authorization': 'Bearer '+this.authService.token});
        let URL = URL_SERVICIOS+"/conversation";
        return this.http.post(URL,data,{headers: headers});
    }

    guardarRespuestas( data: any ){
        let headers = new HttpHeaders({'Authorization': 'Bearer '+this.authService.token});
        let URL = URL_SERVICIOS+"/conversation/savereply";
        return this.http.post(URL,data,{headers: headers});
    }
}
