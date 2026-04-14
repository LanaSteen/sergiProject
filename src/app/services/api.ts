import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Api {

   constructor(private http : HttpClient){
      
   }

   baseUrl = "https://rentcar.stepprojects.ge/api/"  

   getAllCars(url : string){

    return this.http.get(this.baseUrl + url)
   }

}
