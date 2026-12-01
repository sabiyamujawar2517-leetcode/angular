import { Component } from '@angular/core';
import { CounterService } from '../stores/counter-service';

@Component({
  imports: [],
  selector: 'app-control-counter',
  styleUrl: './control-counter.css',
  templateUrl: './control-counter.html',
})
export class ControlCounter {
  constructor(public counterState: CounterService) {}
}
