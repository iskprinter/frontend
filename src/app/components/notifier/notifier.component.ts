import {
  Component,
  ErrorHandler,
  inject,
  NgZone,
} from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-notifier',
  styleUrls: ['./notifier.component.scss'],
  templateUrl: './notifier.component.html',
})
export class NotifierComponent implements ErrorHandler {
  private readonly ngZone = inject(NgZone);
  private readonly _snackBar = inject(MatSnackBar);

  handleError(error: { message: string }): void {
    try {
      const errorMessages = error.message.match(/(Error: .*)\n/);
      if (errorMessages && errorMessages.length > 0) {
        this.openSnackBar(errorMessages[1].replace(/\n/, ' '))
      } else {
        this.openSnackBar(error.message);
      }
    } catch (err) {
      console.error(err);
    }
  }

  openSnackBar(message: string) {
    this.ngZone.run(() => {
      setTimeout(
        () => {
          this._snackBar.open(message, 'Dismiss', {
            duration: 8000,
            panelClass: ['mat-toolbar', 'mat-primary'],
          })
        }, 0);
    })
  }
}
