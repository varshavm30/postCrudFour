import { Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable({
  providedIn: 'root'
})
export class SnackbarService {

  constructor(private _snackBar:MatSnackBar) { }

  showCaseshowSuccess(msg:string){
   this._snackBar.open(msg,'close',{
    horizontalPosition:'left',
    verticalPosition:'top',
    duration:3000
   })
  }
}
