import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';

@Component({
  imports: [CommonModule],
  selector: 'app-pipes-example',
  styleUrl: './pipes-example.css',
  templateUrl: './pipes-example.html',
})
export class PipesExample {
  title = 'advance-to-basic';
  name = signal('Sabiya');
  paycheck = signal(164000);
  company = signal('Angular');
  date = signal(new Date());

  user = {
    name: 'Sabiya',
    age: 22,
    company: 'Angular',
    date: new Date(),
  };
}
