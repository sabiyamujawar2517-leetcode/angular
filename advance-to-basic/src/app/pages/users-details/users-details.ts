import { Component, signal } from '@angular/core';
import { UserService } from '../../stores/user-service';
import { ActivatedRoute } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-users-details',
  styleUrl: './users-details.css',
  templateUrl: './users-details.html',
})
export class UsersDetails {
   userData:any = signal("");
  constructor(public userService: UserService, public route: ActivatedRoute) {}
ngOnInit() {
   const users= this.userService.userList();   
   //get the id from route params
   this.route.params.subscribe(params=>{
    const id = params['id'];
    const user = users.find((user:any)=>user.id==id);
    this.userData.set(user);
   })
}
}
