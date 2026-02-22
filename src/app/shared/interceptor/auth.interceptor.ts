import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor
} from '@angular/common/http';
import { finalize, Observable } from 'rxjs';
import { SpinnerService } from '../service/spinner.service';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {

  constructor(private _spinner:SpinnerService) {}

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    this._spinner.setSpinner(true)
    
    const modifiedReq=request.clone({
      setHeaders:{
        "auth":'Token from LS'
      }
    })
    return next.handle(modifiedReq)//2
      .pipe(
        finalize(()=>{
          this._spinner.setSpinner(false)
        })
      )
  }
  }


