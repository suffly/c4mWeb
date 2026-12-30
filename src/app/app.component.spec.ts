// [Edited by Antigravity | 2026-12-24 18:20] แก้ Unit Test ให้มี HttpClientTestingModule, mock AuthService, NO_ERRORS_SCHEMA และตรวจค่า title/DOM ให้ตรงกับ AppComponent จริง (โค้ดเดิม)
// import { TestBed } from '@angular/core/testing';
// import { RouterTestingModule } from '@angular/router/testing';
// import { AppComponent } from './app.component';
//
// describe('AppComponent', () => {
//   beforeEach(() => TestBed.configureTestingModule({
//     imports: [RouterTestingModule],
//     declarations: [AppComponent]
//   }));
//
//   it('should create the app', () => {
//     const fixture = TestBed.createComponent(AppComponent);
//     const app = fixture.componentInstance;
//     expect(app).toBeTruthy();
//   });
//
//   it(`should have as title 'c4mWeb'`, () => {
//     const fixture = TestBed.createComponent(AppComponent);
//     const app = fixture.componentInstance;
//     expect(app.title).toEqual('c4mWeb');
//   });
//
//   it('should render title', () => {
//     const fixture = TestBed.createComponent(AppComponent);
//     fixture.detectChanges();
//     const compiled = fixture.nativeElement as HTMLElement;
//     expect(compiled.querySelector('.content span')?.textContent).toContain('c4mWeb app is running!');
//   });
// });

// [Added by Antigravity | 2026-12-29 18:29] ระบุ reference types="jasmine" เพื่อให้ TypeScript 6.0 รู้จัก describe/it/expect แม้รันผ่าน tsconfig.json
/// <reference types="jasmine" />
// [End Added by Antigravity | 2026-12-29 18:29]

// [Added by Antigravity | 2026-12-24 18:20] เพิ่ม Unit Test ที่สอดคล้องกับ AppComponent และ AuthService ปัจจุบัน
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideHttpClientTesting } from '@angular/common/http/testing';
// [Edited by Antigravity | 2026-12-29 18:39] เปลี่ยนจาก RouterTestingModule (deprecated) เป็น provideRouter([]) จาก @angular/router (โค้ดเดิม)
// import { RouterTestingModule } from '@angular/router/testing';

// [Added by Antigravity | 2026-12-29 18:39] import provideRouter แทน RouterTestingModule
import { provideRouter } from '@angular/router';
// [End Added by Antigravity | 2026-12-29 18:39]

import { of } from 'rxjs';
import { AppComponent } from './app.component';
import { AuthService } from './services/authen/auth.service';
import { Userprofile } from './models/userprofile';
import { provideHttpClient, withInterceptorsFromDi, withXhr } from '@angular/common/http';

describe('AppComponent', () => {
  const mockAuthService = {
    currentUser: of(new Userprofile()),
    currentUserValue: new Userprofile(),
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
    declarations: [AppComponent],
    schemas: [NO_ERRORS_SCHEMA],
    // [Edited by Antigravity | 2026-12-29 18:39] เปลี่ยนจาก imports: [RouterTestingModule] เป็น provideRouter([]) ใน providers (โค้ดเดิม)
    // imports: [RouterTestingModule],
    // providers: [{ provide: AuthService, useValue: mockAuthService }, provideHttpClient(withInterceptorsFromDi()), provideHttpClientTesting()]

    // [Added by Antigravity | 2026-12-29 18:39] ใช้ provideRouter([]) ใน providers แทน RouterTestingModule
    providers: [{ provide: AuthService, useValue: mockAuthService }, provideRouter([]), provideHttpClient(withXhr(), withInterceptorsFromDi()), provideHttpClientTesting()]
    // [End Added by Antigravity | 2026-12-29 18:39]

}).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it(`should have as title 'C4M'`, () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app.title).toEqual('C4M');
  });

  it('should render router-outlet when not logged in', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('router-outlet')).not.toBeNull();
  });
});
// [End Added by Antigravity | 2026-12-24 18:20]

