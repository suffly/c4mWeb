import { Injectable } from '@angular/core';
import { Router, CanActivateFn, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { AuthService } from '@app/services/authen/auth.service';

@Injectable({providedIn: 'root'})
export class AuthGuard {
  constructor(
    private router: Router,
    private authenService: AuthService
  ) {}

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    const currentUser = this.authenService.currentUserValue;
        let allowedRoles: string[];
        let canAccess: boolean;
        allowedRoles = route.data.allowedRoles;
        // [Edited by Antigravity | 2026-12-30 10:46] บังคับตรวจสอบ access_token, วันหมดอายุ JWT (exp) และ role อย่างปลอดภัย พร้อม redirect กลับ /login เมื่อไม่ผ่าน (โค้ดเดิม)
        // if (allowedRoles == null || allowedRoles.length === 0) {
        //     canAccess = true;
        // } else {
        //     canAccess = allowedRoles.includes(currentUser.role_id.toString());
        // }
        // if (currentUser && canAccess) {
        //     // logged in so return true
        //     return true;
        // }
        // // not logged in so redirect to login page with the return url
        // //this.router.navigate(['/login'], { queryParams: { returnUrl: state.url } });
        // this.authenService.logout();
        // return false;

        // [Added by Antigravity | 2026-12-30 10:46] ตรวจสอบ token และวันหมดอายุ JWT ก่อนอนุญาตเข้า route พร้อมตรวจ role จาก JWT claim หากมี
        const token = currentUser?.access_token;
        if (!currentUser || !token || typeof token !== 'string' || !this.isValidToken(token)) {
            this.authenService.logout();
            this.router.navigate(['/login']);
            return false;
        }

        const effectiveRole = this.getRoleFromToken(token) ?? currentUser.role_id?.toString();
        if (allowedRoles == null || allowedRoles.length === 0) {
            canAccess = true;
        } else {
            canAccess = !!effectiveRole && allowedRoles.includes(effectiveRole);
        }

        if (canAccess) {
            return true;
        }

        this.authenService.logout();
        this.router.navigate(['/login']);
        return false;
        // [End Added by Antigravity | 2026-12-30 10:46]

  }

  // [Added by Antigravity | 2026-12-30 10:46] ฟังก์ชันตรวจสอบโครงสร้างและวันหมดอายุ (exp) ของ JWT รวมถึงดึง role claim
  private decodeJwtPayload(token: string): Record<string, any> | null {
    try {
      const parts = token.split('.');
      if (parts.length !== 3) {
        return null;
      }
      const base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
      const padded = base64.padEnd(base64.length + (4 - (base64.length % 4)) % 4, '=');
      return JSON.parse(atob(padded));
    } catch {
      return null;
    }
  }

  private isValidToken(token: string): boolean {
    const payload = this.decodeJwtPayload(token);
    if (!payload) {
      return false;
    }
    if (typeof payload['exp'] === 'number') {
      const nowSec = Math.floor(Date.now() / 1000);
      if (payload['exp'] <= nowSec) {
        return false;
      }
    }
    return true;
  }

  private getRoleFromToken(token: string): string | null {
    const payload = this.decodeJwtPayload(token);
    if (!payload) {
      return null;
    }
    const claim =
      payload['role_id'] ??
      payload['role'] ??
      payload['http://schemas.microsoft.com/ws/2008/06/identity/claims/role'];
    if (claim === undefined || claim === null) {
      return null;
    }
    return Array.isArray(claim) ? String(claim[0]) : String(claim);
  }
  // [End Added by Antigravity | 2026-12-30 10:46]

};
