import { Component, Inject, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
// [Edited by Antigravity | 2026-12-30 09:09] เปลี่ยน import ToastrService จาก ngx-toastr เป็น @iqx-limited/ngx-toastr สำหรับ Angular 22 (โค้ดเดิม)
// import { ToastrService } from 'ngx-toastr';

// [Added by Antigravity | 2026-12-30 09:09] import ToastrService จาก @iqx-limited/ngx-toastr
import { ToastrService } from '@iqx-limited/ngx-toastr';
// [End Added by Antigravity | 2026-12-30 09:09]

import { Router } from '@angular/router';

import { ConsulationprovinceService } from '@app/services/consulationprovince.service';
import { Consulationprovince } from '@app/models/consulationprovince';
import { Consulationprovinceview } from '@app/models/consulationprovinceview';

@Component({
    selector: 'app-consulationprovince-deletedialog',
    templateUrl: './consulationprovince-deletedialog.component.html',
    styleUrls: ['./consulationprovince-deletedialog.component.css'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class ConsulationprovinceDeletedialogComponent implements OnInit {

  constructor(
    public dialogRef: MatDialogRef<ConsulationprovinceDeletedialogComponent>,
    private toastr: ToastrService,
    private router: Router,
    public ConsulationprovinceService: ConsulationprovinceService,
    @Inject(MAT_DIALOG_DATA) public ConsulationprovinceviewModel: Consulationprovinceview
  ) {}

  ngOnInit(): void {
    
  }

  refresh(): void {
    this.router.routeReuseStrategy.shouldReuseRoute = function () {
      return false;
    };
  }

  async confirmDelete(Consulationprovince: Consulationprovince): Promise<void> {
    (await this.ConsulationprovinceService.DeleteConsulationprovince(Consulationprovince)).subscribe(data => {
      if (data == 0) {this.showWarning('ไม่สามารถลบจังหวัดได้');}
      else {this.showSuccess('ลบจังหวัดเรียบร้อย');}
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
