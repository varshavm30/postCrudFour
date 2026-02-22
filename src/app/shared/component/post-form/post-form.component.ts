import { TmplAstIcu } from '@angular/compiler';
import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, RequiredValidator, Validators } from '@angular/forms';
import { PostService } from '../../service/post.service';
import { Ipost } from '../../model/post';

@Component({
  selector: 'app-post-form',
  templateUrl: './post-form.component.html',
  styleUrls: ['./post-form.component.scss']
})
export class PostFormComponent implements OnInit {
postForm !:FormGroup
postIdArr:Array<number>=[1,2,3,4,5,6,7,8,9,10]
isInEditMode:boolean=false;

  constructor(
    private _posrService:PostService
  ) { }

    ngOnInit(): void {
    this.createPostForm();
    this.patchData();
  
  }
  
createPostForm(){
  this.postForm =new FormGroup({
    title:new FormControl(null,[Validators.required]),
    content:  new FormControl(null,[Validators.required]),
    postId: new FormControl(null,[Validators.required])
  })
}
get f(){
  return this.postForm.controls
}

  onPostAdd(){
    if(this.postForm.valid){
      let post = this.postForm.value// get form api call 
     console.log(post);

     this._posrService.createPost(post)
       .subscribe({
        next:res=>{
          // console.log(res);
         this.postForm.reset() 
         this._posrService.setNewPost({...post,id:res.name})
        },
        error:err=>{
          console.log(err);
          
        }
       }
        
       )
       
    }
  }




editId!:string

  patchData(){//topatch the value in form edit
   this._posrService.editPostObs$
   .subscribe(data=>{
    this.isInEditMode=true;
    this.editId = data.id // for update
    this.postForm.patchValue(data)
   })
  }

  onPostUpdate(){
    if(this.postForm.valid){
      let UPDAT_POST:Ipost = {...this.postForm.value,id:this.editId}
      console.log(UPDAT_POST)
      this._posrService.updatePost(UPDAT_POST)
       .subscribe({
        next:data=>{
         this.postForm.reset()
         this._posrService.setUpdatePost(data)
        this.isInEditMode=false
        },
        error:err=>{
          console.log(err)
        }
       })
    }
  }

}
