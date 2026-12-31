import { Component } from '@angular/core';
import {
  MatCard,
  MatCardSubtitle,
  MatCardTitle,
} from '@angular/material/card';

@Component({
  imports: [
    MatCard,
    MatCardTitle,
    MatCardSubtitle,
  ],
  styleUrls: ['./page-not-found.component.scss'],
  templateUrl: './page-not-found.component.html',
})
export class PageNotFoundComponent { }
