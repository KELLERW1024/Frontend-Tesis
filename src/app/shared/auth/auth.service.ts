// import { HttpClient } from '@angular/common/http';
// import { Injectable } from '@angular/core';
// import { of } from 'rxjs';
// import { catchError, map } from 'rxjs/operators';
// import { URL_SERVICIOS } from 'src/app/config/config';

// @Injectable({
//   providedIn: 'root'
// })
// export class AuthService {

//   constructor( public http: HttpClient ) { }

//   login(email:string,password:string) {
//     // localStorage.setItem('authenticated', 'true');
//     // this.router.navigate([routes.adminDashboard]);
//     let URL = URL_SERVICIOS+"/auth/login";
//     return this.http.post(URL,{email: email,password: password}).pipe(
//       map((auth:any) => {
//         console.log(auth);
//         const result = this.saveLocalStorage(auth);
//         return result;
//       }),
//       catchError((error:any) => {
//         console.log(error);
//         return of(undefined);
//       })
//     );
//   }
//   saveLocalStorage(auth:any){
//     if(auth && auth.access_token){
//       localStorage.setItem("token",auth.access_token);
//       localStorage.setItem("user",JSON.stringify(auth.user));
//       localStorage.setItem('authenticated', 'true');
//       return true;
//     }
//     return false;
//   }

//   logout(){
//     localStorage.removeItem("token");
//     localStorage.removeItem("user");
//     localStorage.removeItem('authenticated');
//     //this.router.navigate([routes.login]);
//   }
// }
