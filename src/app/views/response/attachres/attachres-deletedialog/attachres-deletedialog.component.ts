import { Component, Inject, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
// [Edited by Antigravity | 2026-12-30 09:09] เปลี่ยน import ToastrService จาก ngx-toastr เป็น @iqx-limited/ngx-toastr สำหรับ Angular 22 (โค้ดเดิม)
// import { ToastrService } from 'ngx-toastr';

// [Added by Antigravity | 2026-12-30 09:09] import ToastrService จาก @iqx-limited/ngx-toastr
import { ToastrService } from '@iqx-limited/ngx-toastr';
// [End Added by Antigravity | 2026-12-30 09:09]

import { Router } from '@angular/router';

import { AttachresService } from '@app/services/attachres.service';
import { Attachres } from '@app/models/attachres';

@Component({
    selector: 'app-attachres-deletedialog',
    templateUrl: './attachres-deletedialog.component.html',
    styleUrls: ['./attachres-deletedialog.component.css'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class AttachresDeletedialogComponent implements OnInit {

  constructor(
    public dialogRef: MatDialogRef<AttachresDeletedialogComponent>,
    private toastr: ToastrService,
    private router: Router,
    public AttachresService: AttachresService,
    @Inject(MAT_DIALOG_DATA) public AttachresModel: Attachres
  ) {
    dialogRef.disableClose = true;
  }

  ngOnInit(): void {
    
  }

  refresh(): void {
    this.router.routeReuseStrategy.shouldReuseRoute = function () {
      return false;
    };
  }

  async confirmDelete(Attachres: Attachres): Promise<void> {
    (await this.AttachresService.DeleteAttachres(Attachres)).subscribe(data => {
      if (data == 0) {this.showWarning('ไม่สามารถเอกสารได้');}
      else {this.showSuccess('ลบเอกสารเรียบร้อย');}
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
