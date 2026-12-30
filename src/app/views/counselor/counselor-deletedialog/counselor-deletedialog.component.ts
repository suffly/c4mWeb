import { Component, Inject, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
// [Edited by Antigravity | 2026-12-30 09:09] เปลี่ยน import ToastrService จาก ngx-toastr เป็น @iqx-limited/ngx-toastr สำหรับ Angular 22 (โค้ดเดิม)
// import { ToastrService } from 'ngx-toastr';

// [Added by Antigravity | 2026-12-30 09:09] import ToastrService จาก @iqx-limited/ngx-toastr
import { ToastrService } from '@iqx-limited/ngx-toastr';
// [End Added by Antigravity | 2026-12-30 09:09]

import { Router } from '@angular/router';

import { ConsulationService } from '@app/services/consulation.service';
import { Consulation } from '@app/models/consulation';
import { Consulationview } from '@app/models/consulationview';


@Component({
    selector: 'app-counselor-deletedialog',
    templateUrl: './counselor-deletedialog.component.html',
    styleUrls: ['./counselor-deletedialog.component.css'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class CounselorDeletedialogComponent implements OnInit {

  constructor(
    public dialogRef: MatDialogRef<CounselorDeletedialogComponent>,
    private toastr: ToastrService,
    private router: Router,
    public ConsulationService: ConsulationService,
    @Inject(MAT_DIALOG_DATA) public ConsulationViewModel: Consulationview,
  ) {}

  ngOnInit(): void {
    
  }

  refresh(): void {
    this.router.routeReuseStrategy.shouldReuseRoute = function () {
      return false;
    };
  }

  async confirmDelete(Consulation: Consulation): Promise<void> {
    (await this.ConsulationService.DeleteConsulation(Consulation)).subscribe(data => {
      if (data == 0) {this.showWarning('ไม่สามารถลบผู้หารือได้');}
      else {this.showSuccess('ลบผู้หารือเรียบร้อย');}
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
