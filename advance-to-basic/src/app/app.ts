import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DisplayCounter } from './display-counter/display-counter';
import { ControlCounter } from './control-counter/control-counter';
import { PipesExample } from './pipes-example/pipes-example';

@Component({
  imports: [RouterOutlet, DisplayCounter, ControlCounter, PipesExample],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('advance-to-basic');
}
