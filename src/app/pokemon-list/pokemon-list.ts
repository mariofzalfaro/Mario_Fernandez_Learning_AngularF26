import { Component, inject, computed, signal } from '@angular/core';
import {Pokemon} from '../shared/models/pokemon';
import { PokemonListItem} from '../pokemon-list-item/pokemon-list-item';
import { PokemonService } from '../services/pokemon';
import {RouterLink} from '@angular/router';
import {Confirm} from '../directives/confirm';
import {SavedService} from '../services/saved-service';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  imports: [PokemonListItem, RouterLink, Confirm, MatButtonModule, MatIconModule, MatPaginatorModule],
  selector: 'app-pokemon-list',
  styleUrl: './pokemon-list.css',
  templateUrl: './pokemon-list.html',
})
export class PokemonList {
  private pokemonService = inject(PokemonService);
  private snackBar = inject(MatSnackBar);
  pokemonList = this.pokemonService.pokemonList;
  isLoading = this.pokemonService.isLoading;
  error = this.pokemonService.error;
  apiBaseUrl = this.pokemonService.apiBaseUrl;
  savedService = inject(SavedService);

  pageIndex = signal(0);
  pageSize = signal(10);

  deletePokemon(id: number): void {
    this.pokemonService.removePokemon(id);
    this.snackBar.open('Pokemon deleted', 'OK', { duration: 3000 });
  }

  savedPokemon = computed(() =>
    this.savedService.saved().map(id => this.pokemonList().find(pokemon => pokemon.id === id)).filter(pokemon => pokemon !== undefined));

  sortedList = computed(() =>
    this.savedService.sortOrder() === 'name' ? [...this.pokemonList()].sort((a,b) => a.name.localeCompare(b.name)): this.pokemonList()
  );

  pagedList = computed(() => {
    const start = this.pageIndex() * this.pageSize();
    return this.sortedList().slice(start, start + this.pageSize());
  });

  onPage(event: PageEvent): void {
    this.pageIndex.set(event.pageIndex);
    this.pageSize.set(event.pageSize);
  }

  changeSort(order: string): void {
    this.savedService.sortOrder.set(order);
    this.pageIndex.set(0);
  }
  /*
  onPokemonOpened(id: number): void {
    console.log(id);
    this.pokemonService.removePokemon(id);
  }
*/

}
