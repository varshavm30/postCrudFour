import { Component, Inject, OnInit } from '@angular/core';
import { MatDateFormats } from '@angular/material/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-get-confirm',
  templateUrl: './get-confirm.component.html',
  styleUrls: ['./get-confirm.component.scss']
})
export class GetConfirmComponent implements OnInit {
 msg!:string

  constructor(private _matDialog:MatDialogRef<GetConfirmComponent>,
    @Inject (MAT_DIALOG_DATA)data:string
  ) { this.msg = data}

   ngOnInit(): void {
  }

  onClose(flag:boolean){
    this._matDialog.close(flag)
  }
 
}
