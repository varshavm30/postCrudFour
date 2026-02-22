import { Component, inject } from '@angular/core';
import { SpinnerService } from './shared/service/spinner.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'postCrudFour';
  isLoading:boolean=false

  private _spinnerservice=inject(SpinnerService)

 ngOnInit(): void {
    this._spinnerservice.spinnerObs$
    .subscribe(res=>{
      this.isLoading = res
    })
  }
}
