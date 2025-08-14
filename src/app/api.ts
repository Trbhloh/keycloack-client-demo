import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class Api {

  constructor(private httpClient: HttpClient) {}

  ping(){
    return this.httpClient.get("http://localhost:8081/api/public/ping",{responseType:'text'});
  }

  whoami(){
    return this.httpClient.get("http://localhost:8081/api/user/profile",{responseType:'text'});
  }
  
  admin(){
    return this.httpClient.get("http://localhost:8081/api/admin/metrics",{responseType:'text'});
  }

}
