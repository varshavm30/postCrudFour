import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SpinnerService {
constructor() { }

  private spinnerSubj$:BehaviorSubject<boolean>=new BehaviorSubject<boolean>(false)//4
  spinnerObs$:Observable<boolean> = this.spinnerSubj$.asObservable()

  setSpinner(flag:boolean){
    this.spinnerSubj$.next(flag)
  }
}
