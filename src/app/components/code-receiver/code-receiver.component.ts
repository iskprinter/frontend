import {
  Component,
  inject,
  OnInit,
} from '@angular/core';
import {
  MatCard,
  MatCardTitle,
} from '@angular/material/card';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { Router } from '@angular/router';

import { AuthenticatorService } from 'src/app/services/authenticator/authenticator.service';

@Component({
  imports: [
    MatCard,
    MatCardTitle,
    MatProgressSpinner,
  ],
  selector: 'app-code-receiver',
  styleUrls: ['./code-receiver.component.scss'],
  templateUrl: './code-receiver.component.html',
})
export class CodeReceiverComponent implements OnInit {

  message = 'Completing authentication...'
  spinnerVisible = true
  private readonly authenticatorService = inject(AuthenticatorService);
  private readonly router = inject(Router);

  ngOnInit(): void {
    const parsedUrl = this.router.parseUrl(this.router.url);
    if (!parsedUrl.queryParams.code) {
      this.message = 'Authentication failed :('
      this.spinnerVisible = false;
      console.error('No code found in URL.');
    }
    this.authenticatorService.getTokensFromAuthorizationCode(parsedUrl.queryParams.code).subscribe({
      next: () => this.router.navigate(['']),
      error: (err) => {
        this.message = 'Authentication failed :('
        this.spinnerVisible = false;
        console.error(err);
      }
    });
  }
}
