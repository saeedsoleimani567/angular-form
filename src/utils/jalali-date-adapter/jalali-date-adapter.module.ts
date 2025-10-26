import { NgModule } from '@angular/core';
import { MAT_MOMENT_DATE_ADAPTER_OPTIONS } from '@angular/material-moment-adapter';
import { DateAdapter, MAT_DATE_FORMATS } from '@angular/material/core';
import { JalaliMomentDateAdapter } from './jalali-date-adapter';
import { JALALI_MOMENT_FORMATS } from './jalali-formats';

@NgModule({
  providers: [
    { provide: DateAdapter, useClass: JalaliMomentDateAdapter },
    { provide: MAT_DATE_FORMATS, useValue: JALALI_MOMENT_FORMATS },
    {
      provide: MAT_MOMENT_DATE_ADAPTER_OPTIONS,
      useValue: { useUtc: true },
    },
  ],
})
export class JalaliDateAdapterModule {}
