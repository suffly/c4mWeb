import { Component, Inject, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
// [Edited by Antigravity | 2026-12-30 09:09] เปลี่ยน import ToastrService จาก ngx-toastr เป็น @iqx-limited/ngx-toastr สำหรับ Angular 22 (โค้ดเดิม)
// import { ToastrService } from 'ngx-toastr';

// [Added by Antigravity | 2026-12-30 09:09] import ToastrService จาก @iqx-limited/ngx-toastr
import { ToastrService } from '@iqx-limited/ngx-toastr';
// [End Added by Antigravity | 2026-12-30 09:09]

import { Router } from '@angular/router';

import { ConsulationdetailService } from '@app/services/consulationdetail.service';
import { Consulationdetail } from '@app/models/consulationdetail';
import { Consulationdetailview } from '@app/models/consulationdetailview';

@Component({
    selector: 'app-consulation-deletedialog',
    templateUrl: './consulation-deletedialog.component.html',
    styleUrls: ['./consulation-deletedialog.component.css'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class ConsulationDeletedialogComponent implements OnInit {

  constructor(
    public dialogRef: MatDialogRef<ConsulationDeletedialogComponent>,
    private toastr: ToastrService,
    private router: Router,
    public ConsulationdetailService: ConsulationdetailService,
    @Inject(MAT_DIALOG_DATA) public ConsulationdetailviewModel: Consulationdetailview,
  ) {}

  ngOnInit(): void {
    
  }

  refresh(): void {
    this.router.routeReuseStrategy.shouldReuseRoute = function () {
      return false;
    };
  }

  async confirmDelete(Consulationdetail: Consulationdetail): Promise<void> {
    (await this.ConsulationdetailService.DeleteConsulationdetail(Consulationdetail)).subscribe(data => {
      if (data == 0) {this.showWarning('ไม่สามารถลบข้อปรึกษาหารือได้');}
      else {this.showSuccess('ลบข้อปรึกษาหารือเรียบร้อย');}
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
