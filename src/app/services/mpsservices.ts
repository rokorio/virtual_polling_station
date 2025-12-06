import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Mpsservices {
  public url="http://localhost:3000/mps";

  constructor(private http :HttpClient){}


  getmps():Observable<any[]>{
    return  this.http.get<any[]>(this.url)

  }
  
}
