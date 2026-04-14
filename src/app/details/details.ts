import { ChangeDetectorRef, Component } from '@angular/core';
import { Api } from '../services/api';
import { ActivatedRoute } from '@angular/router';
import { Car } from '../models/car';

@Component({
  selector: 'app-details',
  imports: [],
  templateUrl: './details.html',
  styleUrl: './details.css',
})
export class Details {
   
   constructor(private api : Api, private router : ActivatedRoute, private cdr : ChangeDetectorRef){

      this.router.queryParams.subscribe(params => {
        this.selectedId = params['id'];
      })
  
   }
  
       ngOnInit(){
          this.api.getAllCars(`Car/${this.selectedId}`).subscribe({
            next : (res:any) =>{
              console.log(res);
              this.selectedCar = res
              this.cdr.detectChanges()
          } , 
            error : err => alert(err)
          })
       }


       selectedId! : number
       selectedCar : Car = new Car()



}


// https://rentcar.stepprojects.ge/api/Car/1




