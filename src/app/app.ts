import {Component, inject, signal} from '@angular/core';
import { Pokemon } from './shared/models/pokemon';
import {PokemonList} from './pokemon-list/pokemon-list';
import {RouterLink, RouterLinkActive, RouterOutlet} from '@angular/router';
import {ToggleGuard} from './services/toggle-guard';
import {LoadingService} from './services/loading';
import {ErrorService} from './services/error-service';
import {toSignal} from '@angular/core/rxjs-interop';
import {BreakpointObserver, Breakpoints} from '@angular/cdk/layout';
import {map} from 'rxjs';
import {MatToolbarModule} from '@angular/material/toolbar';
import {MatSidenavModule} from '@angular/material/sidenav';
import {MatListModule} from '@angular/material/list';
import {MatButtonModule} from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';
import {MatProgressBarModule} from '@angular/material/progress-bar';

@Component({
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    MatToolbarModule,
    MatSidenavModule,
    MatListModule,
    MatButtonModule,
    MatIconModule,
    MatProgressBarModule
  ],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  toggleGuard = inject(ToggleGuard);
  loadingService = inject(LoadingService);
  errorService = inject(ErrorService)
  private breakpoints = inject(BreakpointObserver);
  protected readonly title = signal('My First app');

  isHandset = toSignal(
    this.breakpoints.observe(Breakpoints.Handset).pipe(map(result => result.matches)),
    { initialValue: false }
  );

  student: {name:string} & {id:string} =
    {
      name: 'Mario',
      id:'0887177'
    };

  course: {name:string} & {code:string} =
    {
      name:'Java Frameworks',
      code:'MAD307'
    };

}
