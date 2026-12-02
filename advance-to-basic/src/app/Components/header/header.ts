import { Component } from '@angular/core';
//import { Login } from '../../pages/login/login';
//import { Profile } from '../../pages/profile/profile';
//import { Home } from '../../pages/home/home';
//import { About } from '../../pages/about/about';
import { RouterLink } from '@angular/router';

@Component({
  imports: [ RouterLink],
  selector: 'app-header',
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header {}
