// [Edited by Antigravity | 2026-12-24 18:20] นำ CUSTOM_ELEMENTS_SCHEMA ออกเพื่อให้ Angular ตรวจสอบแท็กใน template อย่างเคร่งครัด (โค้ดเดิม)
// import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';

// [Edited by Antigravity | 2026-12-29 18:39] เพิ่ม import provideZoneChangeDetection เพื่อคงการทำงานแบบ Zone.js เดิม 100% เมื่อขึ้น Angular 22 (โค้ดเดิม)
// import { NgModule } from '@angular/core';

// [Added by Antigravity | 2026-12-29 18:39] import NgModule และ provideZoneChangeDetection
import { NgModule, provideZoneChangeDetection } from '@angular/core';
// [End Added by Antigravity | 2026-12-29 18:39]


import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

import { HTTP_INTERCEPTORS, provideHttpClient, withInterceptorsFromDi, withXhr } from '@angular/common/http';
import { JwtInterceptor } from './interceptor/jwt.interceptor';
import { HttpErrorInterceptor } from './interceptor/http-error.interceptor';
// [Edited by Antigravity | 2026-12-30 09:09] เปลี่ยนจาก ngx-toastr (archived/ไม่รองรับ Angular 22) เป็น @iqx-limited/ngx-toastr@5 ด้วย provideToastr() (โค้ดเดิม)
// import { ToastrModule } from 'ngx-toastr';

// [Added by Antigravity | 2026-12-30 09:09] import provideToastr จาก @iqx-limited/ngx-toastr
import { provideToastr } from '@iqx-limited/ngx-toastr';
// [End Added by Antigravity | 2026-12-30 09:09]




//Import Angular Material
import { MatAutocompleteModule} from '@angular/material/autocomplete';
import { MatBadgeModule} from '@angular/material/badge';
import { MatBottomSheetModule} from '@angular/material/bottom-sheet';
import { MatButtonModule} from '@angular/material/button';
import { MatButtonToggleModule} from '@angular/material/button-toggle';
import { MatCardModule} from '@angular/material/card';
import { MatCheckboxModule} from '@angular/material/checkbox';
import { MatChipsModule} from '@angular/material/chips';
import { MatDatepickerModule} from '@angular/material/datepicker';
import { MatDialogModule} from '@angular/material/dialog';
import { MatDividerModule} from '@angular/material/divider';
import { MatExpansionModule} from '@angular/material/expansion';
import { MatFormFieldModule} from '@angular/material/form-field';
import { MatGridListModule} from '@angular/material/grid-list';
import { MatIconModule} from '@angular/material/icon';
import { MatInputModule} from '@angular/material/input';
import { MatListModule} from '@angular/material/list';
import { MatMenuModule} from '@angular/material/menu';
import { MatPaginatorModule} from '@angular/material/paginator';
import { MatProgressBarModule} from '@angular/material/progress-bar';
import { MatProgressSpinnerModule} from '@angular/material/progress-spinner';
import { MatRadioModule} from '@angular/material/radio';
import { MatRippleModule} from '@angular/material/core';
import { MatSelectModule} from '@angular/material/select';
//import { MatSelectFilterModule } from 'mat-select-filter';
import { NgxMatSelectSearchModule } from 'ngx-mat-select-search';
import { MatSidenavModule} from '@angular/material/sidenav';
import { MatSlideToggleModule} from '@angular/material/slide-toggle';
import { MatSliderModule} from '@angular/material/slider';
import { MatSnackBarModule} from '@angular/material/snack-bar';
import { MatSortModule} from '@angular/material/sort';
import { MatStepperModule} from '@angular/material/stepper';
import { MatTableModule} from '@angular/material/table';
import { MatTabsModule} from '@angular/material/tabs';
import { MatToolbarModule} from '@angular/material/toolbar';
import { MatTooltipModule} from '@angular/material/tooltip';
import { MatTreeModule} from '@angular/material/tree';
import { DialogModule } from '@angular/cdk/dialog';

import { CommonModule, NgFor } from '@angular/common';
import { ReactiveFormsModule, FormsModule} from '@angular/forms';
import { DatePipe } from '@angular/common';
import { ThaidatePipe } from './pipes/dateformat/thaidate.pipe';


//export
// [Edited by Antigravity | 2026-12-29 18:39] เปลี่ยนจาก BrowserAnimationsModule (deprecated) เป็น provideAnimationsAsync() (โค้ดเดิม)
// import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

// [Added by Antigravity | 2026-12-29 18:39] import provideAnimationsAsync แทน BrowserAnimationsModule
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
// [End Added by Antigravity | 2026-12-29 18:39]

import { MatOptionModule, MatNativeDateModule , DateAdapter, MAT_DATE_FORMATS, MAT_DATE_LOCALE, NativeDateAdapter } from '@angular/material/core';
// [Edited by Antigravity | 2026-12-29 18:18] ngx-filesaver@21 ยกเลิก FileSaverModule เปลี่ยนเป็น standalone FileSaverDirective (FileSaverService ยังคง providedIn: 'root' เหมือนเดิม) (โค้ดเดิม)
// import { FileSaverModule } from 'ngx-filesaver';

// [Added by Antigravity | 2026-12-29 18:18] import FileSaverDirective แทน FileSaverModule
import { FileSaverDirective } from 'ngx-filesaver';
// [End Added by Antigravity | 2026-12-29 18:18]


//view
import { HomeComponent } from './views/home/home.component';
import { LoginComponent } from './views/login/login.component';
import { MeetingviewlistComponent } from './views/meeting/meetingviewlist/meetingviewlist.component';
import { MeetingInsertdialogComponent } from './views/meeting/meeting-insertdialog/meeting-insertdialog.component';
import { MeetingDeletedialogComponent } from './views/meeting/meeting-deletedialog/meeting-deletedialog.component';
import { CounselorviewlistComponent } from './views/counselor/counselorviewlist/counselorviewlist.component';
import { CounselorInsertdialogComponent } from './views/counselor/counselor-insertdialog/counselor-insertdialog.component';
import { CounselorDeletedialogComponent } from './views/counselor/counselor-deletedialog/counselor-deletedialog.component';
import { ConsulationviewlistComponent } from './views/consulation/consulationviewlist/consulationviewlist.component';
import { ConsulationInsertdialogComponent } from './views/consulation/consulation-insertdialog/consulation-insertdialog.component';
import { ConsulationDeletedialogComponent } from './views/consulation/consulation-deletedialog/consulation-deletedialog.component';
import { ResponselistComponent } from './views/response/responselist/responselist.component';
import { ResponseInsertdialogComponent } from './views/response/response-insertdialog/response-insertdialog.component';
import { ResponseDeletedialogComponent } from './views/response/response-deletedialog/response-deletedialog.component';
import { HeaderComponent } from './views/header/header.component';
import { ConsulationviewdetailComponent } from './views/consulation/consulationviewdetail/consulationviewdetail.component';
import { ConsulationministryInsertdialogComponent } from './views/consulation/consulationministry/consulationministry-insertdialog/consulationministry-insertdialog.component';
import { ConsulationministryDeletedialogComponent } from './views/consulation/consulationministry/consulationministry-deletedialog/consulationministry-deletedialog.component';
import { ConsulationprovinceInsertdialogComponent } from './views/consulation/consulationprovince/consulationprovince-insertdialog/consulationprovince-insertdialog.component';
import { ConsulationprovinceDeletedialogComponent } from './views/consulation/consulationprovince/consulationprovince-deletedialog/consulationprovince-deletedialog.component';
import { AttachInsertdialogComponent } from './views/consulation/attach/attach-insertdialog/attach-insertdialog.component';
import { AttachDeletedialogComponent } from './views/consulation/attach/attach-deletedialog/attach-deletedialog.component';
import { ResponsedetailComponent } from './views/response/responsedetail/responsedetail.component';
import { AttachresInsertdialogComponent } from './views/response/attachres/attachres-insertdialog/attachres-insertdialog.component';
import { AttachresDeletedialogComponent } from './views/response/attachres/attachres-deletedialog/attachres-deletedialog.component';
import { MenuItemComponent } from './views/menu/menu-item/menu-item.component';
import { MenuListItemComponent } from './views/menu/menu-list-item/menu-list-item.component';
import { LoadingComponent } from './loading/loading.component';
import { MpconsultationviewlistComponent } from './views/mp/mpconsultationviewlist/mpconsultationviewlist.component';
import { MpconsultationviewdetailComponent } from './views/mp/mpconsultationviewdetail/mpconsultationviewdetail.component';
import { MpresponseviewlistComponent } from './views/mp/mpresponseviewlist/mpresponseviewlist.component';
import { MpresponseviewdetailComponent } from './views/mp/mpresponseviewdetail/mpresponseviewdetail.component';
import { GaconsultationviewlistComponent } from './views/ga/gaconsultationviewlist/gaconsultationviewlist.component';
import { GaconsultationviewdetailComponent } from './views/ga/gaconsultationviewdetail/gaconsultationviewdetail.component';
import { GaresponseviewlistComponent } from './views/ga/garesponseviewlist/garesponseviewlist.component';
import { GaresponseviewdetailComponent } from './views/ga/garesponseviewdetail/garesponseviewdetail.component';
import { PpsearchComponent } from './views/pp/ppsearch/ppsearch.component';
import { PpsearchdetailComponent } from './views/pp/ppsearchdetail/ppsearchdetail.component';
import { PpresponseComponent } from './views/pp/ppresponse/ppresponse.component';
import { PpresponsedetailComponent } from './views/pp/ppresponsedetail/ppresponsedetail.component';
import { UserviewlistComponent } from './views/adm/user/userviewlist/userviewlist.component';
import { UserInsertdialogComponent } from './views/adm/user/user-insertdialog/user-insertdialog.component';
import { MeetingDownloaddialogComponent } from './views/meeting/meeting-downloaddialog/meeting-downloaddialog.component';
import { ApprovedviewlistComponent } from './views/approve/approvedviewlist/approvedviewlist.component';
import { ApprovedPublicdialogComponent } from './views/approve/approved-publicdialog/approved-publicdialog.component';
import { ApprovedApprovedialogComponent } from './views/approve/approved-approvedialog/approved-approvedialog.component';
import { ApprovedEditdialogComponent } from './views/approve/approved-editdialog/approved-editdialog.component';
import { CostcenterviewlistComponent } from './views/adm/costcenter/costcenterviewlist/costcenterviewlist.component';
import { CostcenterInsertdialogComponent } from './views/adm/costcenter/costcenter-insertdialog/costcenter-insertdialog.component';
import { PartylistviewlistComponent } from './views/adm/partylist/partylistviewlist/partylistviewlist.component';
import { PartylistInsertdialogComponent } from './views/adm/partylist/partylist-insertdialog/partylist-insertdialog.component';
import { MinistryviewlistComponent } from './views/adm/ministry/ministryviewlist/ministryviewlist.component';
import { MinistryInsertdialogComponent } from './views/adm/ministry/ministry-insertdialog/ministry-insertdialog.component';
import { MemberviewlistComponent } from './views/adm/member/memberviewlist/memberviewlist.component';
import { CounselorsviewlistComponent } from './views/adm/member/counselorsviewlist/counselorsviewlist.component';
import { ReportInsertdialogComponent } from './views/pp/report/report-insertdialog/report-insertdialog.component';
import { ReportDeletedialogComponent } from './views/pp/report/report-deletedialog/report-deletedialog.component';
import { ReportDownloaddialogComponent } from './views/pp/report/report-downloaddialog/report-downloaddialog.component';
import { ReportviewlistComponent } from './views/pp/report/reportviewlist/reportviewlist.component';
import { PpsearchdetailsComponent } from './views/pp/ppsearchdetails/ppsearchdetails.component';


export class AppDateAdapter extends NativeDateAdapter {
  override format(date: Date, displayFormat: Object): string {
      date.setUTCHours(date.getUTCHours() + 7, 0, 0);
      if (displayFormat == "input") {
          let day = date.getDate();
          let month = date.getMonth() + 1;
          let year;
          if (date.getFullYear() < 2500)
              year = date.getFullYear() + 543;
          else
              year = date.getFullYear();
          return this._to2digit(day) + '/' + this._to2digit(month) + '/' + year;
      } else {
          let day = date.getMonth() + 1;
          let month = date.getDate();
          let year;
          if (date.getFullYear() < 2500)
              year = date.getFullYear() + 543;
          else
              year = date.getFullYear();

          return this._to2digit(day) + '/' + this._to2digit(month) + '/' + year;
      }
  }

  private _to2digit(n: number) {
      return ('00' + n).slice(-2);
  }
}

export const APP_DATE_FORMATS = {
  parse: {
      dateInput: 'DD/MM/YYYY',
  },
  display: {
      dateInput: 'input',
      monthYearLabel: 'input',
      dateA11yLabel: 'LL',
      monthYearA11yLabel: 'DD/MMM/YYYY',
  },
};

@NgModule({ declarations: [
        ThaidatePipe,
        AppComponent,
        LoginComponent,
        HomeComponent,
        MeetingviewlistComponent,
        MeetingInsertdialogComponent,
        MeetingDeletedialogComponent,
        CounselorviewlistComponent,
        CounselorInsertdialogComponent,
        CounselorDeletedialogComponent,
        ConsulationviewlistComponent,
        ConsulationInsertdialogComponent,
        ConsulationDeletedialogComponent,
        ResponselistComponent,
        ResponseInsertdialogComponent,
        ResponseDeletedialogComponent,
        HeaderComponent,
        ConsulationviewdetailComponent,
        ConsulationministryInsertdialogComponent,
        ConsulationministryDeletedialogComponent,
        ConsulationprovinceInsertdialogComponent,
        ConsulationprovinceDeletedialogComponent,
        AttachInsertdialogComponent,
        AttachDeletedialogComponent,
        ResponsedetailComponent,
        AttachresInsertdialogComponent,
        AttachresDeletedialogComponent,
        MenuItemComponent,
        MenuListItemComponent,
        LoadingComponent,
        MpconsultationviewlistComponent,
        MpconsultationviewdetailComponent,
        MpresponseviewlistComponent,
        MpresponseviewdetailComponent,
        GaconsultationviewlistComponent,
        GaconsultationviewdetailComponent,
        GaresponseviewlistComponent,
        GaresponseviewdetailComponent,
        PpsearchComponent,
        PpsearchdetailComponent,
        PpresponseComponent,
        PpresponsedetailComponent,
        UserviewlistComponent,
        UserInsertdialogComponent,
        MeetingDownloaddialogComponent,
        ApprovedviewlistComponent,
        ApprovedPublicdialogComponent,
        ApprovedApprovedialogComponent,
        ApprovedEditdialogComponent,
        CostcenterviewlistComponent,
        CostcenterInsertdialogComponent,
        PartylistviewlistComponent,
        PartylistInsertdialogComponent,
        MinistryviewlistComponent,
        MinistryInsertdialogComponent,
        MemberviewlistComponent,
        CounselorsviewlistComponent,
        ReportInsertdialogComponent,
        ReportDeletedialogComponent,
        ReportDownloaddialogComponent,
        ReportviewlistComponent,
        PpsearchdetailsComponent,
    ],
    exports: [
        // [Edited by Antigravity | 2026-12-29 18:39] นำ BrowserAnimationsModule (deprecated) ออก เปลี่ยนไปใช้ provideAnimationsAsync() ใน providers แทน (โค้ดเดิม)
        // BrowserAnimationsModule,
        MatToolbarModule,
        MatInputModule,
        MatCardModule,
        MatMenuModule,
        MatIconModule,
        MatButtonModule,
        MatTableModule,
        MatDividerModule,
        MatSlideToggleModule,
        MatSelectModule,
        MatRadioModule,
        MatOptionModule,
        MatProgressSpinnerModule,
        MatDatepickerModule,
        MatFormFieldModule,
        MatNativeDateModule,
        MatSidenavModule,
        MatListModule,
        MatSnackBarModule,
        MatPaginatorModule,
        MatDialogModule,
        MatSortModule,
        MatCheckboxModule,
        MatTabsModule,
        // [Edited by Antigravity | 2026-12-29 18:18] เปลี่ยน FileSaverModule เป็น FileSaverDirective ตาม ngx-filesaver@21 (โค้ดเดิม)
        // FileSaverModule,

        // [Added by Antigravity | 2026-12-29 18:18] export FileSaverDirective แทน FileSaverModule
        FileSaverDirective,
        // [End Added by Antigravity | 2026-12-29 18:18]

        MatProgressBarModule,
        MatAutocompleteModule,
        ReactiveFormsModule,
    ],
    bootstrap: [AppComponent], imports: [BrowserModule,
        AppRoutingModule,
        CommonModule,
        // [Edited by Antigravity | 2026-12-30 09:09] ย้าย ToastrModule.forRoot() ไปใช้ provideToastr() ใน providers ตาม @iqx-limited/ngx-toastr@5 (โค้ดเดิม)
        // ToastrModule.forRoot(),
        MatAutocompleteModule,
        MatBadgeModule,
        MatBottomSheetModule,
        MatButtonModule,
        MatButtonToggleModule,
        MatCardModule,
        MatCheckboxModule,
        MatChipsModule,
        MatDatepickerModule,
        MatDialogModule,
        MatDividerModule,
        MatExpansionModule,
        MatFormFieldModule,
        MatGridListModule,
        MatIconModule,
        MatInputModule,
        MatListModule,
        MatMenuModule,
        MatPaginatorModule,
        MatProgressBarModule,
        MatProgressSpinnerModule,
        MatRadioModule,
        MatRippleModule,
        MatSelectModule,
        //MatSelectFilterModule,
        NgxMatSelectSearchModule,
        MatSidenavModule,
        MatSlideToggleModule,
        MatSliderModule,
        MatSnackBarModule,
        MatSortModule,
        MatStepperModule,
        MatTableModule,
        MatTabsModule,
        MatToolbarModule,
        MatTooltipModule,
        MatTreeModule,
        DialogModule,
        NgFor,
        FormsModule,
        // [Edited by Antigravity | 2026-12-29 18:39] นำ BrowserAnimationsModule (deprecated) ออก เปลี่ยนไปใช้ provideAnimationsAsync() ใน providers แทน (โค้ดเดิม)
        // BrowserAnimationsModule,
        // [Edited by Antigravity | 2026-12-29 18:18] เปลี่ยน FileSaverModule เป็น FileSaverDirective ตาม ngx-filesaver@21 (โค้ดเดิม)
        // FileSaverModule,

        // [Added by Antigravity | 2026-12-29 18:18] import FileSaverDirective แทน FileSaverModule
        FileSaverDirective,
        // [End Added by Antigravity | 2026-12-29 18:18]

        ReactiveFormsModule], providers: [
        { provide: HTTP_INTERCEPTORS, useClass: JwtInterceptor, multi: true },
        { provide: HTTP_INTERCEPTORS, useClass: HttpErrorInterceptor, multi: true },
        { provide: MAT_DATE_LOCALE, useValue: 'th-TH' },
        { provide: DateAdapter, useClass: AppDateAdapter },
        // [Edited by Antigravity | 2026-12-24 18:20] ลบ DatePipe ที่ประกาศซ้ำ และนำ MatDatepickerModule (NgModule) ออกจาก providers (โค้ดเดิม)
        // { provide: DatePipe },
        // { provide: MAT_DATE_FORMATS, useValue: APP_DATE_FORMATS },
        // DatePipe, 
        // MatDatepickerModule,
        // [Added by Antigravity | 2026-12-24 18:20] คงไว้เฉพาะ provider ที่ถูกต้องและไม่ซ้ำ
        { provide: MAT_DATE_FORMATS, useValue: APP_DATE_FORMATS },
        DatePipe,
        provideHttpClient(withXhr(), withInterceptorsFromDi()),

        // [Added by Antigravity | 2026-12-29 18:39] เพิ่ม provideAnimationsAsync() แทน BrowserAnimationsModule และ provideZoneChangeDetection() เพื่อคงพฤติกรรม Zone.js เดิม 100% บน Angular 22
        provideAnimationsAsync(),
        provideZoneChangeDetection({ eventCoalescing: true }),
        // [End Added by Antigravity | 2026-12-29 18:39]

        // [Added by Antigravity | 2026-12-30 09:09] เพิ่ม provideToastr() แทน ToastrModule.forRoot() ตาม @iqx-limited/ngx-toastr@5
        provideToastr(),
        // [End Added by Antigravity | 2026-12-30 09:09]


    ] })
export class AppModule { }
