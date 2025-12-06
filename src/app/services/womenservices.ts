import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Womenservices {
  public url="http://localhost:3000/women";


  constructor(private http :HttpClient){

  }
  getwomen():Observable<any[]>{
    return this.http.get<any[]>(this.url)
  }

  
}
