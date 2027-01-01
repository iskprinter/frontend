import type { MockedObject } from "vitest";
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatCardModule } from '@angular/material/card';

import { ProfileComponent } from 'src/app/components/profile/profile.component';
import { AuthenticatorService } from 'src/app/services/authenticator/authenticator.service';
import { IskprinterApiService } from 'src/app/services/iskprinter-api/iskprinter-api.service';
import { Observable } from 'rxjs';

describe('ProfileComponent', () => {
  let component: ProfileComponent;
  let fixture: ComponentFixture<ProfileComponent>;

  let spyAuthenticatorService: MockedObject<AuthenticatorService>;
  let spyIskprinterApiService: MockedObject<IskprinterApiService>;

  beforeEach(async () => {

    await TestBed.configureTestingModule({
    imports: [
        MatCardModule,
        ProfileComponent
    ],
    providers: [
        {
            provide: AuthenticatorService,
            useValue: {
                getCharacterFromToken: vi.fn().mockName("AuthenticatorService.getCharacterFromToken")
            }
        },
        {
            provide: IskprinterApiService,
            useValue: {
                getCharacterPortrait: vi.fn().mockName("IskprinterService.getCharacterPortrait")
            }
        },
    ],
})
      .compileComponents();

    spyAuthenticatorService = TestBed.inject(AuthenticatorService) as MockedObject<AuthenticatorService>;
    spyAuthenticatorService.getCharacterFromToken.mockReturnValue({
      characterId: 12345,
      characterName: 'some-character-name',
    });
    spyIskprinterApiService = TestBed.inject(IskprinterApiService) as MockedObject<IskprinterApiService>;
    spyIskprinterApiService.getCharacterPortrait.mockReturnValue(new Observable((subscriber) => subscriber.next({ portraitUrl: 'some-portrait' })));
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProfileComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
