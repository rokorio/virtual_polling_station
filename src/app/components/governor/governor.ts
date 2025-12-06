import { Component } from '@angular/core';
import { Governorservice } from '../../services/governorservice';
import { MatCard, MatCardActions, MatCardContent, MatCardHeader, MatCardSubtitle, MatCardTitle } from '@angular/material/card';
import { MatButton } from '@angular/material/button';
import { Router, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-governor',
  imports: [
    MatCard,
  MatCardActions,
  MatCardContent,
  MatCardHeader,
  MatCardSubtitle,
  MatCardTitle,
  MatButton,
  RouterOutlet
  ],
  templateUrl: './governor.html',
  styleUrl: './governor.css',
})
export class Governor {
  cands: any[]=[]
     
     constructor(private governor: Governorservice,private route:Router){}
     
     
     ngOnInit(){
       this.getcanditates();
       
     }
     topresident(id: Number){
    this.route.navigate(['/president'])

  }
     
       getcanditates(){
         this.governor.getgovernors().subscribe({
           next:data =>{
             this.cands = data;
             console.log(this.cands);
             
           }
         });
        }

}
