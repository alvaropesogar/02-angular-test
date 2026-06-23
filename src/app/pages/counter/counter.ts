import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-counter',
  styleUrl: './counter.css',
  templateUrl: './counter.html'
})
export class Counter { 
    counter = 10;
    counterSignal = signal(10);

    increaseBy(value: number): void {
        this.counter += value;
        this.counterSignal.update((current) => current + value);
    }

    decreaseBy(value: number): void { 
        this.counter -= value;
        this.counterSignal.update((current) => current - value);
    }

    reset(): void { 
        this.counter = 0;
        this.counterSignal.set(0);
    }
}