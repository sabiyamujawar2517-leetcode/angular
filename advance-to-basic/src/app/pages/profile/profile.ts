import { Component, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-profile',
  styleUrl: './profile.css',
  templateUrl: './profile.html',
})
export class Profile {
username = signal('sabiya');
age = signal(31)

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


