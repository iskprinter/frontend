import {
  Component,
  inject,
} from '@angular/core';
import { Title } from '@angular/platform-browser';

import { AuthenticatorService } from 'src/app/services/authenticator/authenticator.service';
import { MatToolbar } from '@angular/material/toolbar';
import { RouterLink } from '@angular/router';
import { MatBadge } from '@angular/material/badge';
import { MatButton } from '@angular/material/button';

@Component({
    imports: [
    MatToolbar,
    RouterLink,
    MatBadge,
    MatButton,
  ],
  selector: 'app-nav',
  styleUrls: ['./nav.component.scss'],
  templateUrl: './nav.component.html',
})
export class NavComponent {

  protected title: string;
  private readonly authenticatorService = inject(AuthenticatorService);
  private readonly titleService = inject(Title);

  constructor() {
    this.title = this.titleService.getTitle();
  }

  isLoggedIn() {
    return this.authenticatorService.isLoggedIn();
  }

  logOut() {
    this.authenticatorService.logOut();
  }

}
