import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Governorservice {
  public url="http://localhost:3000/governors";
  constructor(private http :HttpClient){

  }
  getgovernors():Observable<any[]>{
    return this.http.get<any[]>(this.url)
  }

  
}
