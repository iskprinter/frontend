import {
  provideHttpClient,
  withInterceptorsFromDi,
  withXhr,
} from '@angular/common/http';
import {
  ApplicationConfig,
  ErrorHandler,
  importProvidersFrom,
  provideZoneChangeDetection,
} from '@angular/core';
import {
  ErrorStateMatcher,
  ShowOnDirtyErrorStateMatcher,
} from '@angular/material/core';
import { Title } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';

import { NotifierComponent } from 'src/app/components/notifier/notifier.component';
import { RequestThrottlerModule } from 'src/app/modules/request-throttler/request-throttler.module';
import { routes } from 'src/app/app.routes';

// import { APP_CONFIG, loadRuntimeConfig } from '.src/app/app-config';

export const appConfig: ApplicationConfig = {
  providers: [
    {
      provide: ErrorStateMatcher,
      useClass: ShowOnDirtyErrorStateMatcher,
    },
    {
      provide: ErrorHandler,
      useClass: NotifierComponent,
    },
    Title,
    provideHttpClient(
      withXhr(),
      withInterceptorsFromDi(),
    ),
    provideZoneChangeDetection(),
    provideRouter(routes),
    importProvidersFrom(RequestThrottlerModule),
    // {
    //   provide: APP_CONFIG,
    //   useFactory: loadRuntimeConfig,
    // },
  ],
};