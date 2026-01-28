import { Component, OnInit } from '@angular/core';
import { TodosService } from '../../services/todos.service';
import { Itodos } from '../../models/todos';

@Component({
  selector: 'app-todos',
  templateUrl: './todos.component.html',
  styleUrls: ['./todos.component.scss']
})
export class TodosComponent implements OnInit {
  todosArr : Array<Itodos> = []
  comTodosArr : Array<Itodos> = []
  notComTodosArr : Array<Itodos> = []

  constructor(
    private _todosService : TodosService
  ) { }

  ngOnInit(): void {
    
    this._todosService.getTodos().subscribe(res => this.todosArr = res)

    this._todosService.getComTodos().subscribe(res => this.comTodosArr = res)

    this._todosService.getNotComTodos().subscribe(res => this.notComTodosArr = res)

  }

}
