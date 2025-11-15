import { Component, signal, computed, effect } from '@angular/core';
import {CommonModule} from '@angular/common';

@Component({
  selector: 'app-counter',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './counter-component.html',
  styleUrl: './counter-component.scss',
})
export class CounterComponent {
  //initialize signal
  counter = signal(0);
  //initialize computed
  doubledCount= computed(()=> this.counter()*2)
  //computed signal with conditional logic
  status = computed(()=>{
    return this.counter() > 0 ? 'Positive' : this.counter() < 0 ? 'Negative' : 'Zero';
  });
  // Signal to track history
  history = signal<string[]>([]);

  constructor(){
    //effect is triggered whenever dependent signals change
    effect(()=>{
      //Add to history
      const timeStamp = new Date().toLocaleDateString;
      const entry = `${timeStamp}: Count = ${this.counter()} Doubled = ${this.doubledCount()}`;
      this.history.update((prev)=> [entry, ...prev].slice(0,10));
    });
  }

  public increment() {
    this.counter.update((value)=> value + 1);
  }

  public decrement() {
    this.counter.set(this.counter()-1);
  }

  public reset() {
    this.counter.set(0);
  }

}
