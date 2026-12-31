import {
  Component,
  inject,
} from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterOutlet } from '@angular/router';

import { NotifierComponent } from 'src/app/components/notifier/notifier.component';
import { NavComponent } from 'src/app/components/nav/nav.component';
import { SidenavComponent } from 'src/app/components/sidenav/sidenav.component';

@Component({
  imports: [
    NavComponent,
    NotifierComponent,
    RouterOutlet,
    SidenavComponent,
  ],
  selector: 'app-root',
  styleUrls: ['./app.component.scss'],
  templateUrl: './app.component.html',
})
export class AppComponent {

  title = 'ISK Printer';
  private readonly titleService = inject(Title);

  public constructor() {
    this.titleService.setTitle(this.title);
  }
}
