import {
  Component,
  inject,
  OnInit,
} from '@angular/core';
import { MatButton } from '@angular/material/button';
import {
  MatCard,
  MatCardContent,
} from '@angular/material/card';

import { APP_CONFIG } from 'src/app/app-config';
import { AuthenticatorService } from 'src/app/services/authenticator/authenticator.service';

@Component({
  imports: [
    MatCard,
    MatCardContent,
    MatButton,
  ],
  selector: 'app-login',
  styleUrls: ['./login.component.scss'],
  templateUrl: './login.component.html',
})
export class LoginComponent implements OnInit {

  loginButtonDisabled = false;
  loginUrl?: string;
  private readonly authenticatorService = inject(AuthenticatorService);
  private readonly config = inject(APP_CONFIG);

  ngOnInit(): void {
    this.loginButtonDisabled = true;
    const loginUrl = this.authenticatorService.getLoginUrl(this.config.esiClientId);
    this.loginUrl = loginUrl;
    this.loginButtonDisabled = false;
  }

}
