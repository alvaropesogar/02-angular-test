import { DragonballService } from './../../services/dragonball.service';
import { Component } from '@angular/core';
import { signal, computed, inject } from '@angular/core';
import { CharacterList } from '../../components/dragonball/character-list/character-list';
import { CharacterAdd } from '../../components/dragonball/character-add/character-add';

@Component({
  templateUrl: './dragonball-super.html',
  imports: [CharacterList, CharacterAdd],
})
export class DragonballSuper {
  public dragonBallService = inject(DragonballService);
}
