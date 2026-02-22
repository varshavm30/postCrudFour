import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable, Subject } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Ipost, IpostRes } from '../model/post';

@Injectable({
  providedIn: 'root'
})
export class PostService {
BASE_URL:string=environment.BASE_URL
POST_URL:string = `${environment.BASE_URL}/posts.json`

  private newPostSub$:Subject<Ipost>=new Subject<Ipost>();//add
  newPostObs$:Observable<Ipost>=this.newPostSub$.asObservable();

  private removeSub$:Subject<string> = new Subject<string>();
  removeObs$:Observable<string>=this.removeSub$.asObservable();

  private  editPostSub$:Subject<Ipost> = new Subject<Ipost>();
  editPostObs$:Observable<Ipost> = this. editPostSub$.asObservable();

  private updatePostSub$:Subject<Ipost>=new Subject<Ipost>();
  updatePostObs$:Observable<Ipost>=this.updatePostSub$.asObservable()
  constructor(
    private _http:HttpClient
  ) { }

  setNewPost(post:Ipost){
    this.newPostSub$.next(post)
  }

  setRemove(id:string){
    this.removeSub$.next(id)
  }

  setEditPost(post:Ipost){
    this. editPostSub$.next(post)
  }

  setUpdatePost(post:Ipost){
    this.newPostSub$.next(post)
  }
  
  fetchPost():Observable<any>{
   return this._http.get<any>(this.POST_URL)//obj in obj nested
    .pipe(
      map(obj=>{
        let postArr:Array<Ipost>=[]
        for(const key in obj){
          postArr.unshift({...obj[key],id:key})
          
        }
        return postArr
      })
    )
    
  }
 
  createPost(postObj:Ipost):Observable<IpostRes>{
    return this._http.post<any>(this.POST_URL,postObj)
  }

  updatePost(updatePost:Ipost){
   let UPDATE_URL =`${this.BASE_URL}/posts/${updatePost.id}.json`
   return this._http.patch<Ipost>(UPDATE_URL,updatePost)
  }

  removePost(id:string):Observable<string>{
    let REMOVE_URL=`${this.BASE_URL}/posts/${id}.json`
   return this._http.delete<string>(REMOVE_URL)
  }
}
