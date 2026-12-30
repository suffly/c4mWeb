// [Edited by Antigravity | 2026-12-29 18:39] เปลี่ยนจาก platformBrowserDynamic (deprecated) และ enableProdMode (ไม่ต้องเรียกเองแล้วใน Angular 18+) เป็น platformBrowser จาก @angular/platform-browser โดยคงการทำงานเดิม (โค้ดเดิม)
// import { enableProdMode } from '@angular/core';
// import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';
//
// import { AppModule } from './app/app.module';
// import { environment } from './environments/environment';
//
// if(environment.production){
//   enableProdMode();
// }
//
// platformBrowserDynamic().bootstrapModule(AppModule)
//   .catch(err => console.error(err));

// [Added by Antigravity | 2026-12-29 18:39] ใช้ platformBrowser จาก @angular/platform-browser แทน @angular/platform-browser-dynamic
import { platformBrowser } from '@angular/platform-browser';

import { AppModule } from './app/app.module';

platformBrowser().bootstrapModule(AppModule)
  .catch(err => console.error(err));
// [End Added by Antigravity | 2026-12-29 18:39]

