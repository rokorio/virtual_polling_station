import { HttpClient } from '@angular/common/http';
import { Injectable, OnInit } from '@angular/core';
import { Observable } from 'rxjs';

interface Candidates {
    candidate_name: String,
    party_name: String,
    votes:Number ,
    id: String,
  }


@Injectable({
  providedIn: 'root',
})
export class Mcaservice {
  
  
  public url="http://localhost:3000/mcas"
  constructor(private http:HttpClient){}

  getmcas():Observable<any[]>{
     return this.http.get<any[]>(this.url);
  }
}
