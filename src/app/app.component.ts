import { Component, ChangeDetectionStrategy } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterOutlet } from '@angular/router';

import { AuthenticatorService } from 'src/app/services/authenticator/authenticator.service';
import { NotifierComponent } from 'src/app/components/notifier/notifier.component';
import { NavComponent } from 'src/app/components/nav/nav.component';
import { SidenavComponent } from 'src/app/components/sidenav/sidenav.component';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [
    NotifierComponent,
    NavComponent,
    SidenavComponent,
    RouterOutlet,
  ],
  selector: 'app-root',
  styleUrls: ['./app.component.scss'],
  templateUrl: './app.component.html',
})
export class AppComponent {
  title = 'ISK Printer';

  public constructor(
    private titleService: Title,
    public authenticatorService: AuthenticatorService
  ) {
    this.titleService.setTitle(this.title);
  }
}
