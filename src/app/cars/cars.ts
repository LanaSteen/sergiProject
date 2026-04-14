import { ChangeDetectorRef, Component } from '@angular/core';
import { Api } from '../services/api';
import { Car } from '../models/car';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-cars',
  imports: [RouterLink],
  templateUrl: './cars.html',
  styleUrl: './cars.css',
})
export class Cars {
     constructor(private api : Api, private cdr : ChangeDetectorRef){

     }

     ngOnInit(){
        this.api.getAllCars("Car").subscribe({
          next : (res:any) =>{
            console.log(res);
            this.cars = res
            this.cdr.detectChanges()
        },
        error : err => console.log(err)        
        })
     }


     cars : Car[] = []


}
