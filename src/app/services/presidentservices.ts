import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Presidentservices {
  public url="http://localhost:3000/presidents";

  constructor(private http :HttpClient){}


  getpresidents():Observable<any[]>{
    return  this.http.get<any[]>(this.url)

  }
  
  
}
