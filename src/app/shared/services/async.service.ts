import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Itodos } from '../models/todos';

@Injectable({
  providedIn: 'root'
})
export class AsyncService {

  constructor(
    private _httpClient : HttpClient
  ) { }

  BASE_URL : string = environment.BASE_URL;
    TODOS_URL : string = `${this.BASE_URL}/todos`
  
    getTodos() : Observable<Itodos[]> {
      return this._httpClient.get<Itodos[]>(this.TODOS_URL);
    }
  
    getComTodos() : Observable<Itodos[]> {
      return this.getTodos().pipe(
        map(arr => arr.filter(res => res.completed))
      )
    }
  
    getNotComTodos() : Observable<Itodos[]> {
      return this.getTodos().pipe(
        map(arr => arr.filter(res => !res.completed))
      )
    }
}
