import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { APP_CONFIG } from 'src/app/app-config';
import { IskprinterApiService } from 'src/app/services/iskprinter-api/iskprinter-api.service';
import { provideHttpClient, withInterceptorsFromDi, withXhr } from '@angular/common/http';

describe('TradeRecommendationService', () => {
  let service: IskprinterApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({
    imports: [],
    providers: [
        { provide: APP_CONFIG, useValue: { esiClientId: 'test-client-id', iskprinterApiBaseUrl: 'http://test-api-url' } },
        provideHttpClient(withXhr(), withInterceptorsFromDi()),
        provideHttpClientTesting(),
    ]
});
    service = TestBed.inject(IskprinterApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
