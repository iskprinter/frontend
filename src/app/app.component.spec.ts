import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AppComponent } from 'src/app/app.component';
import { AuthenticatorService } from 'src/app/services/authenticator/authenticator.service';

@Component({
  selector: 'app-nav',
  template: '',
})
class MockNavComponent { }

@Component({
  selector: 'app-notifier',
  template: '',
})
class MockNotifierComponent { }

@Component({
  selector: 'app-sidenav',
  template: '',
})
class MockSidenavComponent { }

describe('AppComponent', () => {

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        MockNavComponent,
        MockNotifierComponent,
        MockSidenavComponent,
        AppComponent
      ],
      providers: [
        {
          provide: AuthenticatorService,
          useValue: {
            eveRequest: vi.fn().mockName("AuthenticatorService.eveRequest")
          }
        },
        provideRouter([]),
      ]
    }).compileComponents();

  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.debugElement.componentInstance;
    expect(app).toBeTruthy();
  });

  it(`should have the proper title`, () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.debugElement.componentInstance;
    expect(app.title).toEqual('ISK Printer');
  });

});
