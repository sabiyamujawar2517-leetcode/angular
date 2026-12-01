import { Component } from '@angular/core';
import { CounterService } from '../stores/counter-service';

@Component({
  imports: [],
  selector: 'app-display-counter',
  styleUrl: './display-counter.css',
  templateUrl: './display-counter.html',
})
export class DisplayCounter {

  //service inject through constructor
  constructor(public counterState: CounterService) {}
}
