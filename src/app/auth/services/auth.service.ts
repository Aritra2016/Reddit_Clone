import { Injectable } from "@angular/core";

import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { SignupRequest } from '../models/signup-request';
import { environment } from 'src/environments/environment';
import { AuthenticationResponse } from "../models/authentication-response";
import { LoginRequest } from "../models/login-request";

@Injectable({
   providedIn:'root'
})
export class AuthService{

     private readonly AUTH_API =
      `${environment.apiBaseUrl}/auth`;

   constructor(private http:HttpClient){}

   signUp(signUpRequest: SignupRequest):Observable<any>{
       return this.http.post(
          `${this.AUTH_API}/signup`,
          SignupRequest
      );
}

 login(loginRequest:LoginRequest):Observable<AuthenticationResponse> {
   return this.http.post<AuthenticationResponse>(
      '${this.AUTH_API}/login',loginRequest
   );
 }


}