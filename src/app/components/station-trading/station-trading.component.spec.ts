import type { MockedObject } from "vitest";
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatCardModule } from '@angular/material/card';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTableModule } from '@angular/material/table';

import { AuthenticatorService } from 'src/app/services/authenticator/authenticator.service';
import { IskprinterApiService } from 'src/app/services/iskprinter-api/iskprinter-api.service';
import { EnvironmentService } from 'src/app/services/environment/environment.service';

import { StationTradingComponent } from 'src/app/components/station-trading/station-trading.component';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { Observable } from 'rxjs';
import { ReactiveFormsModule } from '@angular/forms';

describe('StationTradingComponent', () => {
  let component: StationTradingComponent;
  let fixture: ComponentFixture<StationTradingComponent>;

  let spyAuthenticatorService: MockedObject<AuthenticatorService>;
  let spyIskprinterApiService: MockedObject<IskprinterApiService>;
  let spyEnvironmentService: MockedObject<EnvironmentService>;

  beforeEach(async () => {

    await TestBed.configureTestingModule({
    imports: [
        BrowserAnimationsModule,
        MatCardModule,
        MatFormFieldModule,
        MatPaginatorModule,
        MatProgressSpinnerModule,
        MatSelectModule,
        MatTableModule,
        ReactiveFormsModule,
        StationTradingComponent,
    ],
    providers: [
        {
            provide: AuthenticatorService,
            useValue: {
                withIskprinterReauth: vi.fn().mockName("AuthenticatorService.withIskprinterReauth")
            }
        },
        {
            provide: IskprinterApiService,
            useValue: {
                getRegions: vi.fn().mockName("TradeRecommendationService.getRegions")
            }
        },
        {
            provide: EnvironmentService,
            useValue: {
                getVariable: vi.fn().mockName("EnvironmentService.getVariable")
            }
        },
    ]
})
      .compileComponents();

    spyAuthenticatorService = TestBed.inject(AuthenticatorService) as MockedObject<AuthenticatorService>;
    spyIskprinterApiService = TestBed.inject(IskprinterApiService) as MockedObject<IskprinterApiService>;
    spyEnvironmentService = TestBed.inject(EnvironmentService) as MockedObject<EnvironmentService>;

    spyAuthenticatorService.withIskprinterReauth.mockImplementation(() => new Observable((subscriber) => {
      subscriber.next([] as unknown as any);
    }));
    spyIskprinterApiService.getRegions.mockImplementation(() => new Observable((subscriber) => {
      subscriber.next([]);
    }));
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(StationTradingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

});
