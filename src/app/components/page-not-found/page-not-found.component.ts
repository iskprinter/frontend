import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { MatCard, MatCardTitle, MatCardSubtitle } from '@angular/material/card';

@Component({
    selector: 'app-page-not-found',
    templateUrl: './page-not-found.component.html',
    styleUrls: ['./page-not-found.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [MatCard, MatCardTitle, MatCardSubtitle]
})
export class PageNotFoundComponent {

  constructor() { }

}
