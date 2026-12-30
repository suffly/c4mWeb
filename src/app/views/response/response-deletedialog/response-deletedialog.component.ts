import { Component, Inject, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
// [Edited by Antigravity | 2026-12-30 09:09] เปลี่ยน import ToastrService จาก ngx-toastr เป็น @iqx-limited/ngx-toastr สำหรับ Angular 22 (โค้ดเดิม)
// import { ToastrService } from 'ngx-toastr';

// [Added by Antigravity | 2026-12-30 09:09] import ToastrService จาก @iqx-limited/ngx-toastr
import { ToastrService } from '@iqx-limited/ngx-toastr';
// [End Added by Antigravity | 2026-12-30 09:09]

import { Router } from '@angular/router';

import { ResponseService } from '@app/services/response.service';
import { Response } from '@app/models/response';

@Component({
    selector: 'app-response-deletedialog',
    templateUrl: './response-deletedialog.component.html',
    styleUrls: ['./response-deletedialog.component.css'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class ResponseDeletedialogComponent implements OnInit {
  
  constructor(
    public dialogRef: MatDialogRef<ResponseDeletedialogComponent>,
    private toastr: ToastrService,
    private router: Router,
    public ResponseService: ResponseService,
    @Inject(MAT_DIALOG_DATA) public ResponseModel: Response,
  ) {}

  ngOnInit(): void {
    
  }

  async confirmDelete(Response: Response): Promise<void> {
    (await this.ResponseService.DeleteResponse(Response)).subscribe(data => {
      if (data == 0) {this.showWarning('ไม่สามารถลบข้อมูลแจ้งผลข้อปรึกษาหารือได้');}
      else {this.showSuccess('ลบข้อมูลแจ้งผลข้อปรึกษาหารือเรียบร้อย');}
    });
  }
  
  onNoClick(): void {
    this.dialogRef.close();
  }

  showSuccess(message: string) {
    this.toastr.success(message);
  }

  showWarning(message: string) {
    this.toastr.warning(message);
  }

}
