import { Component } from '@angular/core';
import { signal, computed } from '@angular/core';
import { CharacterList } from "../../components/dragonball/character-list/character-list";
import { CharacterAdd } from "../../components/dragonball/character-add/character-add";

interface Character {
  id: number;
  name: string;
  powerLevel: number;
}

@Component({
  templateUrl: './dragonball-super.html',
  imports: [CharacterList, CharacterAdd],
})
export class DragonballSuper {
  name = signal('');
  power = signal(0);

  characters = signal<Character[]>([
    { id: 1, name: 'Goku', powerLevel: 9010 },
    { id: 2, name: 'Vegeta', powerLevel: 8000 },
  ]);

  addCharacter(character: Character) {
    this.characters.update(
      (list) => [...list, character]
    )
  }

  powerClasses = computed(() => {
    return {
      'text-danger': true,
    };
  });
}
