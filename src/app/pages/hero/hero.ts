import { UpperCasePipe } from '@angular/common';
import { Component, signal, computed } from '@angular/core';

@Component({
  imports: [UpperCasePipe],
  templateUrl: './hero.html',
  styleUrls: ['./hero.css'],
})

/** * The Hero class represents a hero with a name and age.
 * It provides methods to get the hero's description, change the hero's details, and reset the hero's details.
 */
export class Hero {
  name = signal('Ironman');
  age = signal(45);

  heroDescription = computed(() => {
    return `${this.name()} is ${this.age()} years old.`;
  });

  capitalizedName = computed(() => {
    return this.name().toUpperCase();
  });

  /**
   * Changes the hero's name to "Spiderman" and age to 18.
   */
  changeHero() {
    this.name.set('Spiderman');
  }

  changeAge() {
    this.age.set(30);
  }

  /**
   * Resets the hero's name to "Ironman" and age to 45.
   */
  resetForm() {
    this.name.set('Ironman');
    this.age.set(45);
  }
}
