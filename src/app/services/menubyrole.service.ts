import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '@environments/environment';
import { map } from 'rxjs/operators';
// [Edited by Antigravity | 2026-12-29 16:43] เพิ่ม import lastValueFrom เพื่อแทนที่ .toPromise() ที่ถูก deprecate (โค้ดเดิม)
// import { Observable } from 'rxjs';

// [Added by Antigravity | 2026-12-29 16:43] import lastValueFrom จาก rxjs
import { Observable, lastValueFrom } from 'rxjs';
// [End Added by Antigravity | 2026-12-29 16:43]

import { NavItem } from '@app/models/nav-item';

@Injectable({
  providedIn: 'root'
})
export class MenubyroleService {

  constructor(private http: HttpClient) { }
  readonly baseUrl = `${environment.apiURL}/api/menubyroles`;
  outputData: NavItem = new NavItem();

  GetMenu_by_Role(inputData: NavItem) {
    const promise = new Promise<NavItem[]>((resolve, reject) => {
      // [Edited by Antigravity | 2026-12-29 16:43] เปลี่ยน .toPromise() เป็น lastValueFrom(..., { defaultValue: undefined }) โดยคงการทำงานเดิมทุกประการ (โค้ดเดิม)
      // this.http.post<NavItem[]>(`${this.baseUrl}/GetMenu_by_Role/`, inputData).toPromise()

      // [Added by Antigravity | 2026-12-29 16:43] ใช้ lastValueFrom แทน .toPromise()
      lastValueFrom(this.http.post<NavItem[]>(`${this.baseUrl}/GetMenu_by_Role/`, inputData), { defaultValue: undefined })
      // [End Added by Antigravity | 2026-12-29 16:43]

        .then((res: any) => {
          res.map((outputData: NavItem[]) => {
            return outputData;
          });
          resolve(res);
        },
          err => {
            reject(err);
          }
        );
    });
    return promise;
  }

  Canactivemenu(role_id: number, route: string) {
    return this.http.get<number>(`${this.baseUrl}/Canactivemenu/${role_id}${route}/`)
      .pipe(map((result: number) => {
        return result;
      })
    );
  }
}
