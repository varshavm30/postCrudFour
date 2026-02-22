import { Component, OnInit } from '@angular/core';
import { Ipost } from '../../model/post';
import { PostService } from '../../service/post.service';
import { SnackbarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-post-dashboard',
  templateUrl: './post-dashboard.component.html',
  styleUrls: ['./post-dashboard.component.scss']
})
export class PostDashboardComponent implements OnInit {
postArr:Array<Ipost>=[]
  constructor(private _postService:PostService,
    private _snackbar:SnackbarService
  ) { }

   trackById(index:number,post:Ipost){
    return post.id
   }
   
  ngOnInit(): void {
   this.getPost();
   this.onCreate();
   this.onRemove();
   this.onUpdate();
  }

  getPost(){
    this._postService.fetchPost()
      .subscribe({
        next:data=>{
          console.log(data);
          this.postArr=data
        },
        error:err=>{
          console.log(err)
        }
      })
  }

  onCreate(){
    this._postService.newPostObs$
     .subscribe(data=>{
        this.postArr.unshift(data)
        this._snackbar.showCaseshowSuccess(`The object with id ${data.id} is added successfully`)
     })
  }

  onRemove(){
    this._postService.removeObs$
       .subscribe(id=>{
         let getIndex=this.postArr.findIndex(f=>f.id === id)
         this.postArr.splice(getIndex,1)
         this._snackbar.showCaseshowSuccess(`the object with is ${id} is removes successfully`)
       })
  }

  onUpdate(){
    this._postService.updatePostObs$
      .subscribe(post=>{
       let getIndex = this.postArr.findIndex(f=>f.id===post.id)
       this.postArr[getIndex] = post;
       this._snackbar.showCaseshowSuccess(`the object with id ${post.id} is updated Successfully`)
      })
  }

}
