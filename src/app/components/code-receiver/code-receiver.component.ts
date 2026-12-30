import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { Router } from '@angular/router';

import { AuthenticatorService } from 'src/app/services/authenticator/authenticator.service';
import { MatCard, MatCardTitle } from '@angular/material/card';
import { MatProgressSpinner } from '@angular/material/progress-spinner';

@Component({
    selector: 'app-code-receiver',
    templateUrl: './code-receiver.component.html',
    styleUrls: ['./code-receiver.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [MatCard, MatCardTitle, MatProgressSpinner]
})
export class CodeReceiverComponent implements OnInit {
  message: string = 'Completing authentication...'
  spinnerVisible: boolean = true

  constructor(
    public authenticatorService: AuthenticatorService,
    private router: Router,
  ) { }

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
