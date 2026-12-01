import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { DisplayCounter } from './display-counter/display-counter';
import { ControlCounter } from './control-counter/control-counter';
import { PipesExample } from './pipes-example/pipes-example';
import { TrimTextPipe } from './custom-pipe/trim-text-pipe';
import { CommonModule } from '@angular/common';
import { CurrencyConvertorPipe } from './custom-pipe/currency-convertor-pipe';
import { Header } from './Components/header/header';

@Component({
  imports: [RouterOutlet, DisplayCounter, ControlCounter, 
    PipesExample,TrimTextPipe,CommonModule,CurrencyConvertorPipe,
    RouterOutlet,RouterLink,Header
  ],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('advance-to-basic');
  //pipe name is always in camel case
  name = signal("My name is khan.... testing trim text pipe" )
  amount = signal(10000)
}
