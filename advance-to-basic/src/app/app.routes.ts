import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { About } from './pages/about/about';
import { Profile } from './pages/profile/profile';
import { Login } from './pages/login/login';
import { PageNotFound } from './pages/page-not-found/page-not-found';
import { Users } from './pages/users/users';
import { UsersDetails } from './pages/users-details/users-details';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Home },
   { path: 'about', component: About },
  { path: 'about/:name', component: About },
   { path: 'about/:name/:age', component: About },
  { path: 'profile', component: Profile },
  { path: 'login', component: Login },
 { path: 'users', component: Users },
  { path: 'users-details/:id', component: UsersDetails },
  
  //lazy loading of setting component
    { path: 'settings', loadComponent: () => import('./pages/setting/setting').then((c)=>c.Setting) },
   // {path:'**',component: PageNotFound},

];
