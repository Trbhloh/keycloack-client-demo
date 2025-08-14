import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Api } from './api';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {


  message:String = "";
  constructor(private apiService: Api) {}

  loginPressed(){

  }
  logoutPressed(){

  }

  pingPressed(){
    this.apiService.ping().subscribe({
      next: (data) => this.message = data.toString(),
      error: (error:HttpErrorResponse) => this.message = `Error code: ${error.status} - ${error.message}`
  })
}

  userInfoPressed(){
    this.apiService.whoami().subscribe({
      next: (data) => this.message = data.toString(),
      error: (error:HttpErrorResponse) => this.message = `Error code: ${error.status} - ${error.message}`
    });
  }

  adminPressed(){
    this.apiService.admin().subscribe({
      next: (data) => this.message = data.toString(),
      error: (error:HttpErrorResponse) => this.message = `Error code: ${error.status} - ${error.message}`
    });
  }
   
}
