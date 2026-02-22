import { Component, Input, OnInit } from '@angular/core';
import { Ipost } from '../../model/post';
import { PostService } from '../../service/post.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';
import { filter, switchMap } from 'rxjs';

@Component({
  selector: 'app-post-card',
  templateUrl: './post-card.component.html',
  styleUrls: ['./post-card.component.scss']
})
export class PostCardComponent implements OnInit {
 @Input() postObj!:Ipost
  constructor(
    private _postservice:PostService,
    private _matDialog :MatDialog
  ) { }

  ngOnInit(): void {
  }

onPostEdit(post:Ipost){
  console.log(this.postObj);
 this._postservice.setEditPost(this.postObj)
}
  
onPostREmove(id:string){
  let matConfig = new MatDialogConfig()
  matConfig.data = `Are you sure you want to remove post with id ${id}`
  matConfig.disableClose = true,
  matConfig.width="400px"

  this._matDialog.open(GetConfirmComponent,matConfig)
   .afterClosed()
   .pipe(
    filter(res=>res===true),
    switchMap(()=>{
      return this._postservice.removePost(this.postObj.id)
    })
   )
   .subscribe({
    next:data=>{
      console.log(data);
      this._postservice.setRemove(this.postObj.id)
      
    },
    error:err=>{
      console.log(err);
      
    }
   })
}
}
