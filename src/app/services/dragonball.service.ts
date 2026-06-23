import { Character } from './../interfaces/character.interface';
import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class DragonballService {
  characters = signal<Character[]>([
    { id: 1, name: 'Goku', powerLevel: 9010 },
    { id: 2, name: 'Vegeta', powerLevel: 8000 },
  ]);

  addCharacter(character: Character) {
    this.characters.update((list) => [...list, character]);
  }
}
