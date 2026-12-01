import { Service, signal } from '@angular/core';

@Service()
export class CounterService {
    counter = signal(16);

    Increament() {
        this.counter.update((value) => value + 1);
    }

    Decrement() {
        if(this.counter() > 0) {
      this.counter.update((value) => value - 1);
        }
        
    }
    Reset() {
        this.counter.set(0);
    }
}
