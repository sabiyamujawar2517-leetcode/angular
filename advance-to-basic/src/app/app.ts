import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
//import { DisplayCounter } from './display-counter/display-counter';
//import { ControlCounter } from './control-counter/control-counter';
//import { PipesExample } from './pipes-example/pipes-example';
//import { TrimTextPipe } from './custom-pipe/trim-text-pipe';
//import { CommonModule } from '@angular/common';
//import { CurrencyConvertorPipe } from './custom-pipe/currency-convertor-pipe';
//import { Header } from './Components/header/header';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  //protected readonly title = signal('advance-to-basic');
  //pipe name is always in camel case
  //name = signal("My name is khan.... testing trim text pipe" )
  //amount = signal(10000)
  userForm = new FormGroup({
    name: new FormControl('', [Validators.required,Validators.maxLength(15)]),
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required, Validators.minLength(6)])
  });

  
  
submitForm() {  
  console.log("form submitted:", this.userForm.value);
}
get name() { return this.userForm.get('name'); }
get email() { return this.userForm.get('email'); }
get password() { return this.userForm.get('password'); }  
reset()
  { 
    this.userForm.reset();
}
}