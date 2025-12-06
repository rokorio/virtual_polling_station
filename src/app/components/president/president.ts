import { Component } from '@angular/core';
import { Presidentservices } from '../../services/presidentservices';
import { MatCard, MatCardActions, MatCardContent, MatCardHeader, MatCardSubtitle, MatCardTitle } from '@angular/material/card';
import { MatButton } from '@angular/material/button';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-president',
  imports: [
    MatCard,
  MatCardActions,
  MatCardContent,
  MatCardHeader,
  MatCardSubtitle,
  MatCardTitle,
  MatButton,RouterOutlet
  ],
  templateUrl: './president.html',
  styleUrl: './president.css',
})
export class President {
  cands: any[]=[]
     
     constructor(private prezo: Presidentservices){}
     
     
     ngOnInit(){
       this.getcanditates();
       
     }
     
       getcanditates(){
         this.prezo.getpresidents().subscribe({
           next:data =>{
             this.cands = data;
             console.log(this.cands);
             
           }
         });
        }

}
