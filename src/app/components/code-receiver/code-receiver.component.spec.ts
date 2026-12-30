import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

import { AuthenticatorService } from 'src/app/services/authenticator/authenticator.service';

import { CodeReceiverComponent } from 'src/app/components/code-receiver/code-receiver.component';
import { Router, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';

describe('CodeReceiverComponent', () => {
  let component: CodeReceiverComponent;
  let fixture: ComponentFixture<CodeReceiverComponent>;

  let authenticatorServiceStub: Partial<AuthenticatorService> = {
    isLoggedIn: () => true,
    getTokensFromAuthorizationCode: (authorizationCode: string) => new Observable((subscriber) => subscriber.next('some-access-token'))
  };

  let routerStub: Partial<Router> = {
    parseUrl: (_: string) => {
      const urlTree = new UrlTree();
      urlTree.queryParams = {
        code: 'some-code'
      };
      return urlTree;
    },
    navigate: () => Promise.resolve(true)
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
    imports: [
        MatCardModule,
        MatProgressSpinnerModule,
        CodeReceiverComponent,
    ],
    providers: [
        {
            provide: AuthenticatorService,
            useValue: authenticatorServiceStub
        },
        {
            provide: Router,
            useValue: routerStub
        }
    ]
})
      .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CodeReceiverComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {

    expect(component).toBeTruthy();
  });

});
