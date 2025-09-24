import { HttpClient } from '@angular/common/http';
import {inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Emp {

private apiUrl = 'https://localhost:7239/api/Employee';

private fetch = 'https://localhost:7239/api/Employee';

  constructor(private http:HttpClient) {}

 // INSERT FUNTION // 
   addUser(user: any): Observable<any>{
    return this.http.post(this.apiUrl, user);
   }

  // FETCH FUNTION //
   Getdata(){
    return this.http.get(this.fetch);
   }

  // DELETE FUNTION  //
   deleteEmployee(id: number) {
  return this.http.delete(`https://localhost:7239/api/Employee/${id}`);
  }

  // UPDATE EMPLOYEE //
  UpdateEmployee(id: number , data:any){
    return this.http.put(`https://localhost:7239/api/Employee/${id}`,data);
  }

}
