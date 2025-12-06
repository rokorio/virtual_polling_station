import { Component, OnInit, ChangeDetectionStrategy, signal, computed } from '@angular/core';

import {
  MatCard,
  MatCardActions,
  MatCardContent,
  MatCardHeader,
  MatCardSubtitle,
  MatCardTitle,
} from '@angular/material/card';
import { MatButton } from '@angular/material/button';
import { Mpsservices } from '../../services/mpsservices';
import { Router, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-mps',
  imports: [ MatCard,
    MatButton,
    MatCardContent,
    MatCardTitle,
    MatCardSubtitle,
    MatCardHeader,
    MatCardActions,
    RouterOutlet],
  templateUrl: './mps.html',
  styleUrl: './mps.css',
  changeDetection:ChangeDetectionStrategy.OnPush
})
export class Mps  implements OnInit{
  cands: any[]=[]

  constructor(private mpss: Mpsservices, private route :Router){}

  ngOnInit(){
    this.getcandidates();
    
  }
  towomen(id: Number){
    this.route.navigate(['/women'])

  }

  getcandidates(){
    this.mpss.getmps().subscribe({
      next: data => {
        this.cands=data;
        console.log(this.cands);
        
      },
      error:err => console.log(err)
      
    })
  }

}
