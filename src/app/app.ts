import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
//import {CounterComponent} from '../app/counter-component/counter-component'
import { TodoComponent } from '../app/todo-component/todo-component'

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, TodoComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('SignalDemoApp');
}
