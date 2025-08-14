import {  HttpClientModule } from '@angular/common/http';
import { Component, signal } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouterOutlet } from '@angular/router';
import {Post} from './post/post';
import { Data } from './data';
import {CommonModule,NgFor} from '@angular/common';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet ,BrowserModule,HttpClientModule,Post,Data,CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('http-observables-demo');
post$:any; //$is used for observables
constructor(private dataService:Data){
  this.post$=this.dataService.getPost();//calling get post from data service class
}
}
