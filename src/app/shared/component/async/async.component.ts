import { Component, OnInit } from '@angular/core';
import { AsyncService } from '../../services/async.service';
import { Itodos } from '../../models/todos';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-async',
  templateUrl: './async.component.html',
  styleUrls: ['./async.component.scss']
})
export class AsyncComponent implements OnInit {
  todoArrObs$ !: Observable<Itodos[]> 
  comTodoArrObs$ !: Observable<Itodos[]> 
  notComTodoArrObd$ !: Observable<Itodos[]>

  constructor(
    private _asyncService : AsyncService
  ) { }

  ngOnInit(): void {
    this.todoArrObs$ = this._asyncService.getTodos()

    this.comTodoArrObs$ = this._asyncService.getComTodos()

    this.notComTodoArrObd$ = this._asyncService.getNotComTodos()

  }

}
