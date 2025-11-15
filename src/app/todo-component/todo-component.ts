import { Component, signal, computed, effect } from '@angular/core';
import {CommonModule} from '@angular/common';

interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

@Component({
  selector: 'app-todo',
  imports: [CommonModule],
  templateUrl: './todo-component.html',
  styleUrl: './todo-component.scss',
})

export class TodoComponent {
    //declare and initialize todos
    todos = signal<Todo[]>([]);
    nextId = 1;

    totalTodos = computed(()=> {
      return this.todos().length;
    })

    completedTodos = computed(()=>{
      return this.todos().filter(todo=> todo.completed).length;
    })

    remainingTodos = computed(()=>{
      return this.todos().filter(todo=> !todo.completed).length;
    })

    constructor(){
      effect(()=>{
        console.log('Todos updated:', this.todos());
        console.log('Statistics:', {
          total: this.totalTodos(),
          completed: this.completedTodos(),
          remaining: this.remainingTodos()
        });
      })
    }

    addTodo(todo: string){
      this.todos.update(todos =>
        [...todos, {
          id: this.nextId++,
          completed: false,
          text: todo.trim()
        }]
      )
    }

    toggleTodo(id:number){
      this.todos.update(todos =>
        todos.map(todo => 
          todo.id === id? {...todo,completed: !todo.completed} : todo
        )
      )
    }

    removeTodo(id:number){
      this.todos.update(todos=>
        todos.filter(todo=> todo.id !== id)
      )
    }
}

