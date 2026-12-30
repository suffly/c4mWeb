import { Component, Inject, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
// [Edited by Antigravity | 2026-12-30 09:09] เปลี่ยน import ToastrService จาก ngx-toastr เป็น @iqx-limited/ngx-toastr สำหรับ Angular 22 (โค้ดเดิม)
// import { ToastrService } from 'ngx-toastr';

// [Added by Antigravity | 2026-12-30 09:09] import ToastrService จาก @iqx-limited/ngx-toastr
import { ToastrService } from '@iqx-limited/ngx-toastr';
// [End Added by Antigravity | 2026-12-30 09:09]

import { Router } from '@angular/router';

import { MeetingService } from 'src/app/services/meeting.service';
import { Meetingview } from 'src/app/models/meetingview';
import { Meeting } from 'src/app/models/meeting';
import { Userprofile } from '@app/models/userprofile';

@Component({
    selector: 'app-meeting-deletedialog',
    templateUrl: './meeting-deletedialog.component.html',
    styleUrls: ['./meeting-deletedialog.component.css'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class MeetingDeletedialogComponent implements OnInit {

  constructor(
    public dialogRef: MatDialogRef<MeetingDeletedialogComponent>,
    private toastr: ToastrService,
    private router: Router,
    public MeetingService: MeetingService,
    @Inject(MAT_DIALOG_DATA) public MeetingViewModel: Meetingview,
   ) {}

  currentUser: Userprofile;
  private readonly CURRENT_USER = 'currentUser';

  ngOnInit(): void {
    this.currentUser = JSON.parse(localStorage.getItem(this.CURRENT_USER) || '{}');
  }

  refresh(): void {
    this.router.routeReuseStrategy.shouldReuseRoute = function () {
      return false;
    };
  }

  async confirmDelete(Meeting: Meeting): Promise<void> {
    Meeting.user_login = this.currentUser.user_login;
    (await this.MeetingService.DeleteMeeting(Meeting)).subscribe(data => {
      if (data == 0) {this.showWarning('ไม่สามารถลบข้อมูลการประชุมได้');}
      else {this.showSuccess('ลบข้อมูลการประชุมเรียบร้อย');}  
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
