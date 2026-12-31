import {
  ChangeDetectionStrategy,
  Component,
  inject,
  Injectable,
  OnInit,
} from '@angular/core';

import { APP_CONFIG } from 'src/app/app-config';
import { AuthenticatorService } from 'src/app/services/authenticator/authenticator.service';
import { RequestInformerService } from 'src/app/services/request-informer/request-informer.service';
import { MatCard, MatCardContent } from '@angular/material/card';
import { MatButton } from '@angular/material/button';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [
    MatCard,
    MatCardContent,
    MatButton,
  ]
})
@Injectable({ providedIn: "root" })
export class LoginComponent implements OnInit {

  private readonly config = inject(APP_CONFIG);
  loginUrl?: string;
  loginButtonDisabled: boolean = false;

  constructor(
    public authenticatorService: AuthenticatorService,
    public requestInformer: RequestInformerService,
  ) { }

  ngOnInit(): void {
    this.loginButtonDisabled = true;
    const loginUrl = this.authenticatorService.getLoginUrl(this.config.esiClientId);
    this.loginUrl = loginUrl;
    this.loginButtonDisabled = false;
  }

}
