import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FbShareService {

  accessToken:any
  constructor(private httpclient:HttpClient) { }

  public uploadImagetoFb(url:File,inputValue:any): Observable<any> {
    //let access_token = sessionStorage.getItem('token')
    let access_token = ""
    
    var formData: any = new FormData();
    formData.append('access_token', access_token);
    formData.append('src', url);
    formData.append('message', inputValue);
    return this.httpclient.post(`https://graph.facebook.com/104483142616321/photos`,formData);
  }
}
