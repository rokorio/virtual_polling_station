import { Component, OnInit, ChangeDetectionStrategy, signal, computed } from '@angular/core';
import { Mcaservice } from '../../services/mcaservice';
import {
  MatCard,
  MatCardActions,
  MatCardContent,
  MatCardHeader,
  MatCardSubtitle,
  MatCardTitle,
} from '@angular/material/card';
import { MatButton } from '@angular/material/button';
import { Router, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-mcas',
  imports: [
    MatCard,
    MatButton,
    MatCardContent,
    MatCardTitle,
    MatCardSubtitle,
    MatCardHeader,
    MatCardActions,
    RouterOutlet
  ],
  templateUrl: './mcas.html',
  styleUrl: './mcas.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Mcas implements OnInit {
  candidates: any[] = [];
  candidatesvotes= signal(0);
  
  constructor(private mcacad: Mcaservice , private route:Router) {}

  ngOnInit() {
    this.getcandidates();
  }
  vote(id : number,num:number){
    const votes =this.candidatesvotes.update(value => value + 1 + num ); 
    this.route.navigate(['/mps']);   
    
    

  }
  getcandidates() {
    this.mcacad.getmcas().subscribe({
      next: (data) => {
        this.candidates = data;
        console.log(this.candidates);
        console.log('data collected successfully!!!');
      },
      error: (err) => console.log(err),
    });
  }
}
