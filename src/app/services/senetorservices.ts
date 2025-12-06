import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Senetorservices {
  public url="http://localhost:3000/senetors";
  constructor(private http :HttpClient){

  }
  getsenators():Observable<any[]>{
    return this.http.get<any[]>(this.url)
  }

  
}
