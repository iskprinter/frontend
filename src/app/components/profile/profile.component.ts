import {
  Component,
  inject,
  OnInit,
} from '@angular/core';
import {
  MatCard,
  MatCardHeader,
  MatCardLgImage,
  MatCardSubtitle,
  MatCardTitle,
  MatCardTitleGroup,
} from '@angular/material/card';

import { AuthenticatorService } from 'src/app/services/authenticator/authenticator.service';
import { IskprinterApiService } from 'src/app/services/iskprinter-api/iskprinter-api.service';

@Component({
  imports: [
    MatCard,
    MatCardHeader,
    MatCardLgImage,
    MatCardSubtitle,
    MatCardTitle,
    MatCardTitleGroup,
  ],
  selector: 'app-profile',
  styleUrls: ['./profile.component.scss'],
  templateUrl: './profile.component.html',
})
export class ProfileComponent implements OnInit {

  protected characterId?: number;
  protected characterName?: string;
  protected characterPortraitUrl?: string;
  private readonly authenticatorService = inject(AuthenticatorService);
  private readonly iskprinterApiService = inject(IskprinterApiService);

  async ngOnInit(): Promise<void> {
    const character = this.authenticatorService.getCharacterFromToken();
    this.characterId = character.characterId;
    this.characterName = character.characterName;
    this.iskprinterApiService.getCharacterPortrait(character.characterId).subscribe({
      next: ({ portraitUrl }) => this.characterPortraitUrl = portraitUrl
    });
  }

}
