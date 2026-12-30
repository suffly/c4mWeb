import { Injectable } from '@angular/core';
import { HttpRequest, HttpHandler, HttpEvent, HttpInterceptor } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthService } from '@app/services/authen/auth.service';
// [Added by Antigravity | 2026-12-30 10:46] import environment เพื่อตรวจสอบโดเมน API ก่อนแนบ Authorization Header
import { environment } from '@environments/environment';
// [End Added by Antigravity | 2026-12-30 10:46]

// import 'rxjs/add/observable/of';

@Injectable()
export class JwtInterceptor implements HttpInterceptor {

  constructor(private authenService: AuthService) {}

  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {

    let currentUser = this.authenService.currentUserValue;
    // [Edited by Antigravity | 2026-12-30 10:46] แนบ Authorization Header เฉพาะ request ที่ส่งไปยัง API ของระบบเท่านั้น ป้องกัน Token รั่วไหลไปยังโดเมนภายนอก (โค้ดเดิม)
    // if (currentUser && currentUser.access_token) {
    //   request = request.clone({
    //       setHeaders: {
    //       Authorization: `Bearer ${currentUser.access_token}`
    //       }
    //   });
    // }

    // [Added by Antigravity | 2026-12-30 10:46] ตรวจสอบว่า URL ขึ้นต้นด้วย apiURL หรือ apiURLAuthen ก่อนแนบ Bearer Token
    const isApiUrl = request.url.startsWith(environment.apiURL) || request.url.startsWith(environment.apiURLAuthen);
    if (isApiUrl && currentUser && currentUser.access_token) {
      request = request.clone({
          setHeaders: {
          Authorization: `Bearer ${currentUser.access_token}`
          }
      });
    }
    // [End Added by Antigravity | 2026-12-30 10:46]


    return next.handle(request);
  }
}
