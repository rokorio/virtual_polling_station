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
import { Womenservices } from '../../services/womenservices';
import { Router, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-women',
  imports: [MatCard,MatButton,
  MatCardActions,
  MatCardContent,
  MatCardHeader,
  RouterOutlet,
  MatCardSubtitle,
  MatCardTitle,],
  templateUrl: './women.html',
  styleUrl: './women.css',
  changeDetection:ChangeDetectionStrategy.OnPush
})
export class Women  implements OnInit{
  cands: any[]=[]

constructor(private women:Womenservices, private route:Router){}
tosenetor(id: Number){
    this.route.navigate(['/senetor'])

  }

ngOnInit(){
  this.getcanditates();
  
}

  getcanditates(){
    this.women.getwomen().subscribe({
      next:data =>{
        this.cands = data;
        console.log(this.cands);
        
      }
    })

}}
