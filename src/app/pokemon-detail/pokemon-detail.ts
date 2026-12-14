import {Component, computed, inject, input, OnDestroy, OnInit} from '@angular/core';
import {PokemonService} from '../services/pokemon';
import {UpperCasePipe} from '@angular/common';
import {Highlight} from '../directives/highlight';
import {SavedService} from '../services/saved-service';
import {RouterLink} from '@angular/router';
import {MatButtonModule} from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';
import {MatSnackBar} from '@angular/material/snack-bar';

@Component({
  imports: [
    UpperCasePipe,
    Highlight,
    RouterLink,
    MatButtonModule,
    MatIconModule
  ],
  selector: 'app-pokemon-detail',
  styleUrl: './pokemon-detail.css',
  templateUrl: './pokemon-detail.html',
})
export class PokemonDetail {
  private pokemonService = inject(PokemonService);
  private snackBar = inject(MatSnackBar);
  savedService = inject(SavedService);
  id = input.required<string>();
  pokemon = computed(() =>
    this.pokemonService.pokemonList().find(pokemon => pokemon.id === Number(this.id())
    ));

  private openedAt = 0;

  ngOnInit(): void {
    const id = Number(this.id());
    const pokemon = this.pokemonService.pokemonList().find(p => p.id === Number(this.id()));
    this.openedAt = Date.now();
    console.log(`[lifecycle] opened: ${pokemon?.name}`);
  }

  ngOnDestroy(): void {
    const seconds = Math.round((Date.now() - this.openedAt) / 1000);
    console.log(`[lifecycle] closed: ${this.pokemon()?.name} after ${seconds} seconds`);
  }

  toggleSaved(id: number): void {
    this.savedService.toggle(id);
    const message = this.savedService.isSaved(id) ? 'Pokemon saved' : 'Pokemon removed from saved';
    this.snackBar.open(message, 'OK', { duration: 3000 });
  }

}
