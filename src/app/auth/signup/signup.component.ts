import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { SignRequestpayload } from './signup-request.payload';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css']
})
export class SignupComponent implements OnInit {

  signUpForm!: FormGroup;
  signupRequestPayLoad: SignRequestpayload;

  constructor(){
    this.signupRequestPayLoad={
      username:'',
      email:'',
      password:''
    }
  }

  ngOnInit(): void {
    this.signUpForm = new FormGroup({
      email: new FormControl('', [Validators.required, Validators.email]),
      username: new FormControl('', Validators.required),
      password: new FormControl('', Validators.required)
    });
  }

  signUp() {
    
   this.signupRequestPayLoad.email= this.signUpForm.get('email')?.value;

   this.signupRequestPayLoad.password= this.signUpForm.get('password')?.value;

   this.signupRequestPayLoad.username=
   this.signUpForm.get('username')?.value;
    }

    
  }

