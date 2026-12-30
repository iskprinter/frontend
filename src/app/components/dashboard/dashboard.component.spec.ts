import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatCardModule } from '@angular/material/card';
import { Character } from 'src/app/entities/Character';

import { AuthenticatorService } from 'src/app/services/authenticator/authenticator.service';

import { DashboardComponent } from 'src/app/components/dashboard/dashboard.component';

@Component({
    selector: 'app-station-trading',
    template: '',
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [MatCardModule]
})
class MockStationTradingComponent {
  @Input() character?: Character;
}

@Component({
    selector: 'app-profile',
    template: '',
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [MatCardModule]
})
class MockProfileComponent { }

describe('DashboardComponent', () => {

  let component: DashboardComponent;
  let fixture: ComponentFixture<DashboardComponent>;

  let authenticatorServiceStub: Partial<AuthenticatorService> = {
    isLoggedIn: () => true,
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
    imports: [
        MatCardModule,
        DashboardComponent,
        MockStationTradingComponent,
        MockProfileComponent
    ],
    providers: [{ provide: AuthenticatorService, useValue: authenticatorServiceStub }]
})
      .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

});
