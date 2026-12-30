import { Component, OnInit, ElementRef, Input, Output, Inject, ChangeDetectorRef, ChangeDetectionStrategy } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormArray, AbstractControl, ValidationErrors, FormControl, NgForm, FormGroupDirective } from "@angular/forms";
import { MatSnackBar, MatSnackBarHorizontalPosition, MatSnackBarVerticalPosition, } from '@angular/material/snack-bar';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { ErrorStateMatcher } from '@angular/material/core';
import { Router } from '@angular/router';
// [Edited by Antigravity | 2026-12-30 09:09] เปลี่ยน import ToastrService จาก ngx-toastr เป็น @iqx-limited/ngx-toastr สำหรับ Angular 22 (โค้ดเดิม)
// import { ToastrService } from 'ngx-toastr';

// [Added by Antigravity | 2026-12-30 09:09] import ToastrService จาก @iqx-limited/ngx-toastr
import { ToastrService } from '@iqx-limited/ngx-toastr';
// [End Added by Antigravity | 2026-12-30 09:09]

import { MatTableDataSource } from '@angular/material/table';
import { FileSaverService } from 'ngx-filesaver';
import { DatePipe } from '@angular/common';

import { Template } from '@app/models/template';
import { Meetingview } from '@app/models/meetingview';
import { TemplateService } from '@app/services/template.service';
import { MeetingviewlistComponent } from '../meetingviewlist/meetingviewlist.component';
import { ReportmeetingService } from '@app/services/reportmeeting.service';

@Component({
    selector: 'app-meeting-downloaddialog',
    templateUrl: './meeting-downloaddialog.component.html',
    styleUrls: ['./meeting-downloaddialog.component.css'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class MeetingDownloaddialogComponent implements OnInit {

  dataSource = new MatTableDataSource<Template>();
  displayedColumns: string[] = ['index', 'template_topic', 'actions'];
  horizontalPosition: MatSnackBarHorizontalPosition = 'center';
  verticalPosition: MatSnackBarVerticalPosition = 'top';
  templateModel: Template[];
  loading: boolean = true;
  date:Date;

  constructor(
    public dialogRef: MatDialogRef<MeetingviewlistComponent>,
    private formBuilder: FormBuilder,
    private router: Router,
    private _snackBar: MatSnackBar,
    private ref: ChangeDetectorRef,
    private toastr: ToastrService,
    public datepipe:DatePipe,
    private FileSaverService: FileSaverService,
    private TemplateService: TemplateService,
    private ReportmeetingService: ReportmeetingService,

    @Inject(MAT_DIALOG_DATA) public MeetingViewModel: Meetingview,
  ) {
    dialogRef.disableClose = true;
  }

  ngOnInit(): void {
    this.loaddata();
  }

  loaddata()
  {
    this.loading = true;
    var template_input = new Template()
    template_input.templatetype_id = 1;
    this.TemplateService.DDLtemplate(template_input).subscribe(data => {
      this.templateModel = data;
      this.dataSource.data = data;
      this.loading = false;
    });
  }

  download(i:number,data:Template) {
    this.loading = true;

    if (this.MeetingViewModel.count_consulationtotal == 0)
    {
      this.showWarning('ไม่สามารถดาวน์โหลดข้อมูลได้');
      this.loading = false;
    }
    else
    {
      if (data.template_index == 1)
        {
          var filename = "";
          this.ReportmeetingService.Createmeetingsummaryreport(this.MeetingViewModel.meeting_id).subscribe((response: Blob) => {
            this.date = new Date();
            let latest_date = this.datepipe.transform(this.date, 'ddMMyyyy_HHmmss');
            filename = data.template_topic + latest_date?.toString() + ".xlsx";
            this.FileSaverService.save(response, filename);
            this.showSuccess('ดาวน์โหลดข้อมูลสำเร็จ');
            this.loading = false;
          }),
            (error: any) => console.log('Error downloading the file'), //when you use stricter type checking
            () => console.info('File downloaded successfully');
            this.loading = false;
        }

        if (data.template_index == 2)
          {
            var filename = "";
            this.ReportmeetingService.Createmeetingstatisticreport(this.MeetingViewModel.meeting_id).subscribe((response: Blob) => {
              this.date = new Date();
              let latest_date = this.datepipe.transform(this.date, 'ddMMyyyy_HHmmss');
              filename = data.template_topic + latest_date?.toString() + ".xlsx";
              this.FileSaverService.save(response, filename);
              this.showSuccess('ดาวน์โหลดข้อมูลสำเร็จ');
              this.loading = false;
            }),
              (error: any) => console.log('Error downloading the file'), //when you use stricter type checking
              () => console.info('File downloaded successfully');
              this.loading = false;
          }
    
        if (data.template_index == 3)
        {
          var filename = "";
          this.ReportmeetingService.Createmeetingresultreport(this.MeetingViewModel.meeting_id).subscribe((response: Blob) => {
            this.date = new Date();
            let latest_date = this.datepipe.transform(this.date, 'ddMMyyyy_HHmmss');
            filename = data.template_topic + latest_date?.toString() + ".xlsx";
            this.FileSaverService.save(response, filename);
            this.showSuccess('ดาวน์โหลดข้อมูลสำเร็จ');
            this.loading = false;
          }),
            (error: any) => console.log('Error downloading the file'), //when you use stricter type checking
            () => console.info('File downloaded successfully');
            this.loading = false;
        }

        if (data.template_index == 4)
        {
          var filename = "";
          this.ReportmeetingService.Createmeetingmplistreport(this.MeetingViewModel.meeting_id).subscribe((response: Blob) => {
            this.date = new Date();
            let latest_date = this.datepipe.transform(this.date, 'ddMMyyyy_HHmmss');
            filename = data.template_topic + latest_date?.toString() + ".xlsx";
            this.FileSaverService.save(response, filename);
            this.showSuccess('ดาวน์โหลดข้อมูลสำเร็จ');
            this.loading = false;
          }),
            (error: any) => console.log('Error downloading the file'), //when you use stricter type checking
            () => console.info('File downloaded successfully');
            this.loading = false;
        }

        if (data.template_index == 5)
        {
          var filename = "";
          this.ReportmeetingService.Createmeetingmplistchannelreport(this.MeetingViewModel.meeting_id).subscribe((response: Blob) => {
            this.date = new Date();
            let latest_date = this.datepipe.transform(this.date, 'ddMMyyyy_HHmmss');
            filename = data.template_topic + latest_date?.toString() + ".xlsx";
            this.FileSaverService.save(response, filename);
            this.showSuccess('ดาวน์โหลดข้อมูลสำเร็จ');
            this.loading = false;
          }),
            (error: any) => console.log('Error downloading the file'), //when you use stricter type checking
            () => console.info('File downloaded successfully');
            this.loading = false;
        }

    }
  }


  onNoClick(): void {
    this.dialogRef.close();
  }

  openSnackBar(message: string) {
    this._snackBar.open(message, 'Success', {
      horizontalPosition: this.horizontalPosition,
      verticalPosition: this.verticalPosition,
    });
    this._snackBar.open(message, 'Warning', {
      horizontalPosition: this.horizontalPosition,
      verticalPosition: this.verticalPosition,
    });
  }

  showSuccess(message: string) {
    this.toastr.success(message);
  }

  showWarning(message: string) {
    this.toastr.warning(message);
  }

}