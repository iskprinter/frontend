import type { MockedObject } from "vitest";
import { TestBed } from '@angular/core/testing';
import { Character } from 'src/app/entities/Character';
import { AuthenticatorService } from 'src/app/services/authenticator/authenticator.service';

import { CharacterService } from 'src/app/services/character/character.service';

describe('CharacterService', () => {

  let service: CharacterService;
  let mockAuthenticatorService: MockedObject<AuthenticatorService>;
  let character: Character;

  beforeEach(() => {

    TestBed.configureTestingModule({
      providers: [
        {
          provide: AuthenticatorService,
          useValue: {
            backendRequest: vi.fn().mockName("AuthenticatorService.backendRequest"),
            eveRequest: vi.fn().mockName("AuthenticatorService.eveRequest"),
            getAccessToken: vi.fn().mockName("AuthenticatorService.getAccessToken")
          }
        }
      ]
    });

    mockAuthenticatorService = TestBed.inject(AuthenticatorService) as MockedObject<AuthenticatorService>;
    service = TestBed.inject(CharacterService);

    // Create a default character (some tests will reinstantiate this)
    character = {
      id: 95448633,
      name: 'Kronn 8',
    };

  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

});
