import { Component, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-about',
  styleUrl: './about.css',
  templateUrl: './about.html',
})
export class About {
  userData = signal({name:'sayali',age:30});
  constructor(public route: ActivatedRoute) {}

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      const name = params['name'];
      const age = params['age'];
      console.log('Name:', name);
      console.log('Age:', age);
    });
  }
}
