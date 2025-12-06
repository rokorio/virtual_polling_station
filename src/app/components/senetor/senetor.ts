import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';

import {
  MatCard,
  MatCardActions,
  MatCardContent,
  MatCardHeader,
  MatCardSubtitle,
  MatCardTitle,
} from '@angular/material/card';
import { MatButton } from '@angular/material/button';
import { Senetorservices } from '../../services/senetorservices';
import { Router, RouteReuseStrategy, RouterOutlet } from '@angular/router';



@Component({
  selector: 'app-senetor',
  imports: [ MatCard,
  MatCardActions,
  MatCardContent,
  RouterOutlet,
  MatCardHeader,
  MatCardSubtitle,
  MatCardTitle,
  MatButton],
  templateUrl: './senetor.html',
  styleUrl: './senetor.css',
})
export class Senetor {
   cands: any[]=[]
   
   constructor(private senetor: Senetorservices,private route:Router){}
   
   togovernor(id: Number){
    this.route.navigate(['/governor'])

  }
   
   ngOnInit(){
     this.getcanditates();
     
   }
   
     getcanditates(){
       this.senetor.getsenators().subscribe({
         next:data =>{
           this.cands = data;
           console.log(this.cands);
           
         }
       });
      }
}
