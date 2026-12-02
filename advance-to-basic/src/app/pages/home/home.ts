import { Component, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {

  constructor(public route: Router) {}
 userData=signal({name:'pranali',age:28});
  navigateToProfile()
  {
    this.route.navigate(['/profile'], 
      { queryParams: { name: "sabiya", age: 31 } }); 
  }
  navigateToAbout()
  {
    this.route.navigate(['/about/' + this.userData().name + '/' + this.userData().age], 
      { queryParams: { name: this.userData().name, age: this.userData().age } }); 
  }
}
