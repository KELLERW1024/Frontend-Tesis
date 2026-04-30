import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { AuthService } from 'src/app/authentication/services/auth.service';
import { URL_SERVICIOS } from 'src/app/config/config';

@Injectable({
  providedIn: 'root'
})
export class PlanService {


  url = URL_SERVICIOS +"/plans";
  
  constructor( private http: HttpClient, public authService: AuthService) { }

  obtenerPlanes(){
    // this.url 
    console.log("TOKEN: " + this.authService.token )
    let headers = new HttpHeaders({'Authorization': 'Bearer ' + this.authService.token});
    return this.http.get( this.url ,
      {   headers
      });
  }
    
}
