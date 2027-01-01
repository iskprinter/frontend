import {
  Component,
  Input,
} from '@angular/core';
import {
  ComponentFixture,
  TestBed,
} from '@angular/core/testing';
import { MatCardModule } from '@angular/material/card';

import { AuthenticatorService } from 'src/app/services/authenticator/authenticator.service';
import { Character } from 'src/app/entities/character';
import { DashboardComponent } from 'src/app/components/dashboard/dashboard.component';

@Component({
  imports: [MatCardModule],
  selector: 'app-station-trading',
  template: '',
})
class MockStationTradingComponent {
  @Input() character?: Character;
}

@Component({
  imports: [MatCardModule],
  selector: 'app-profile',
  template: '',
})
class MockProfileComponent { }

describe('DashboardComponent', () => {

  let component: DashboardComponent;
  let fixture: ComponentFixture<DashboardComponent>;

  const authenticatorServiceStub: Partial<AuthenticatorService> = {
    isLoggedIn: () => true,
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        DashboardComponent,
        MatCardModule,
        MockProfileComponent,
        MockStationTradingComponent,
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
