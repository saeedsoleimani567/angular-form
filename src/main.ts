import jalaliMoment from 'jalali-moment';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { routes } from './app/app.routes';
import { App } from './app/app';
import { JalaliDateAdapterModule } from './utils/jalali-date-adapter/jalali-date-adapter.module';
import { importProvidersFrom, InjectionToken, LOCALE_ID } from '@angular/core';
import fa from '@angular/common/locales/fa';

import { registerLocaleData } from '@angular/common';
registerLocaleData(fa, 'fa');
export const MAT_FORM_FIELD_OPTIONS = {
  appearance: 'outline',
  subscriptSizing: 'dynamic',
};
export const SITE_KEY = new InjectionToken<string>('siteKey', {
  providedIn: 'root',
  factory: () => '',
});
export const DEFAULT_DATE = new InjectionToken(
  'default date to be used inside forms',
  {
    providedIn: 'root',
    factory: () => jalaliMoment(),
  }
);
bootstrapApplication(App, {
  providers: [provideRouter(routes),
  importProvidersFrom(

    JalaliDateAdapterModule,),
  {
    provide: LOCALE_ID,
    useValue: 'fa',
  },
  ],

});
jalaliMoment.fn.toISOString = function () {
  return this.format('jYYYY/jMM/jDD');
};
jalaliMoment.fn.toString = function () {
  return this.format('jYYYY/jMM/jDD');
};


