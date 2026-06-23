import { Component } from '@angular/core';
import { signal, computed } from '@angular/core';

interface Character {
  id: number;
  name: string;
  powerLevel: number;
}

@Component({
  templateUrl: './dragonball.html',
  imports: [],
})
export class Dragonball {
  name = signal('');
  power = signal(0);

  characters = signal<Character[]>([
    { id: 1, name: 'Goku', powerLevel: 9010 },
    // { id: 2, name: 'Vegeta', powerLevel: 8000 },
    // { id: 3, name: 'Gohan', powerLevel: 3000 },
    // { id: 4, name: 'Vamcha', powerLevel: 10000 },
  ]);

  addCharacter() {
    if (!this.name() || !this.power() || this.power() <= 0) {
      return;
    }

    const newCharacter: Character = {
      id: this.characters().length + 1,
      name: this.name(),
      powerLevel: this.power(),
    };

    // this.characters().push(newCharacter);
    this.characters.update((list) => [...list, newCharacter]);

    this.resetFields();
  }

  resetFields() {
    this.name.set('');
    this.power.set(0);
  }

  powerClasses = computed(() => {
    return {
      'text-danger': true,
    };
  });
}
