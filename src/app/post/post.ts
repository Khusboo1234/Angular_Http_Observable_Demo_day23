import { Component } from '@angular/core';
import { Data } from '@angular/router';//service
@Component({
  selector: 'app-post',
  imports: [],
  templateUrl: './post.html',
  styleUrl: './post.css'
})
export class Post {
post$:any; //$means observation
constructor(private dataService:Data){
  this.post$=dataService.getPost();//calling getpost from data service class
}
}
