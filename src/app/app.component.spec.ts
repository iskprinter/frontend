import type { MockedObject } from "vitest";
import { Component, ChangeDetectionStrategy } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AppComponent } from 'src/app/app.component';
import { AuthenticatorService } from 'src/app/services/authenticator/authenticator.service';

@Component({
    selector: 'app-nav',
    template: '',
    changeDetection: ChangeDetectionStrategy.Eager,
})
class MockNavComponent { }

@Component({
    selector: 'app-notifier',
    template: '',
    changeDetection: ChangeDetectionStrategy.Eager,
})
class MockNotifierComponent { }

@Component({
    selector: 'app-sidenav',
    template: '',
    changeDetection: ChangeDetectionStrategy.Eager,
})
class MockSidenavComponent { }

describe('AppComponent', () => {

  let mockAuthenticatorService: MockedObject<AuthenticatorService>;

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

    mockAuthenticatorService = TestBed.inject(AuthenticatorService) as MockedObject<AuthenticatorService>;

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
