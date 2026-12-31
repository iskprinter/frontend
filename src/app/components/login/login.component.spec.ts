import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LayoutModule } from '@angular/cdk/layout';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatMenuModule } from '@angular/material/menu';
import { MatSnackBarModule } from '@angular/material/snack-bar';

import { APP_CONFIG } from 'src/app/app-config';
import { AuthenticatorService } from 'src/app/services/authenticator/authenticator.service';

import { LoginComponent } from 'src/app/components/login/login.component';

describe('LoginComponent', () => {
  let component: LoginComponent;
  let fixture: ComponentFixture<LoginComponent>;

  const authenticatorServiceStub: Partial<AuthenticatorService> = {
    getLoginUrl: () => 'loginUrl',
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        LayoutModule,
        MatButtonModule,
        MatCardModule,
        MatGridListModule,
        MatIconModule,
        MatMenuModule,
        MatSnackBarModule,
        LoginComponent,
      ],
      providers: [
        { provide: APP_CONFIG, useValue: { esiClientId: 'test-client-id', iskprinterApiBaseUrl: 'http://test-api-url' } },
        { provide: AuthenticatorService, useValue: authenticatorServiceStub },
      ]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LoginComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should compile', () => {
    expect(component).toBeTruthy();
  });
});
