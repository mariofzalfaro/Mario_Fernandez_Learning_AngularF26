import {Directive, inject, input, output} from '@angular/core';
import {MatDialog} from '@angular/material/dialog';
import {ConfirmDialog} from '../confirm-dialog/confirm-dialog';

@Directive({
  selector: '[appConfirm]',
  host: {
    '(click)' : 'ask()',
  }
})
export class Confirm {
  private dialog = inject(MatDialog);
  question = input('', {alias: 'appConfirm'});
  confirmed = output<void>();

  ask(): void {
    this.dialog.open(ConfirmDialog, { data: { message: this.question() } })
      .afterClosed().subscribe(result => {
      if (result === true) {
        this.confirmed.emit();
      }
    });
  }
}
