import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { TestBed } from '@angular/core/testing';

import { APP_CONFIG } from 'src/app/app-config';
import { AuthenticatorService } from 'src/app/services/authenticator/authenticator.service';
import { LocalStorageService } from 'src/app/services/local-storage/local-storage.service';
import { MockLocalStorageService } from 'src/app/test/MockLocalStorageService';
import { Router } from '@angular/router';
import { provideHttpClient, withInterceptorsFromDi, withXhr } from '@angular/common/http';
import { NoValidCredentialsError } from 'src/app/errors/NoValidCredentialsError';

describe('AuthenticatorService', () => {

  let httpTestingController: HttpTestingController;
  const defaultMockBackendUrl = 'http://some-backend-url';

  let mockLocalStorageService: MockLocalStorageService;

  let service: AuthenticatorService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        {
          provide: APP_CONFIG,
          useValue: {
            esiClientId: 'test-client-id',
            iskprinterApiBaseUrl: defaultMockBackendUrl,
          }
        },
        {
          provide: LocalStorageService,
          useClass: MockLocalStorageService
        },
        {
          provide: Router,
          useValue: {
            navigate: vi.fn().mockName("Router.navigate")
          }
        },
        provideHttpClient(withXhr(), withInterceptorsFromDi()),
        provideHttpClientTesting(),
        provideRouter([]),
      ]
    });
    httpTestingController = TestBed.inject(HttpTestingController);
    mockLocalStorageService = TestBed.inject(LocalStorageService) as unknown as MockLocalStorageService;
    service = TestBed.inject(AuthenticatorService);
  });

  afterEach(() => {
    httpTestingController.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('Sign-in and sign-out', () => {


    it('should throw an error if there is no access token', () => {
      expect(() => service.getAccessToken())
        .toThrow(NoValidCredentialsError);
    });

    it('should properly assess that the user is logged in', () => {
      mockLocalStorageService.setItem('accessToken', 'some-token');
      const loginState = service.isLoggedIn();
      expect(loginState).toBe(true);
    });

    it('should properly assess that the user is logged out', () => {
      mockLocalStorageService.removeItem('accessToken');
      const loginState = service.isLoggedIn();
      expect(loginState).toBe(false);
    });

  });

});
