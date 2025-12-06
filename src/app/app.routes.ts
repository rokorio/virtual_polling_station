import { Routes } from '@angular/router';
import { Mcas } from './components/mcas/mcas';
import { Login } from './components/login/login';
import { Mps } from './components/mps/mps';
import { Women } from './components/women/women';
import { Governor } from './components/governor/governor';
import { Senetor } from './components/senetor/senetor';
import { President } from './components/president/president';


export const routes: Routes = [
   
   {
    path: '', redirectTo: 'login', pathMatch: 'full'
   },
   {
    path:'login',
    component:Login
   },
   {
    path:"mcas",
    component:Mcas
   },
   {
      path:"mps",
      component:Mps
   },
   {
      path:"women",
      component:Women
   },
   {
      path:"governor",
      component:Governor
   },
   {
      path:"senetor",
      component:Senetor
   },
   {
      path:"president",
      component:President
   }
   
   

];
