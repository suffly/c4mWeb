import { Meetingchannel } from '../models/meetingchannel';
import { Injectable } from '@angular/core';
import { HttpClient, HttpEvent, HttpRequest } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { map } from 'rxjs/operators';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MeetingchannelService {

  constructor(private http: HttpClient) { }
  readonly baseUrl = `${environment.apiURL}/api/meetingchannels`

  GetMeetingChannel(Meetingchannel: Meetingchannel): Observable<any> {
    return this.http.post<Meetingchannel[]>(`${this.baseUrl}/GetMeetingChannel`, Meetingchannel).pipe(
      map((MeetingchannelData: Meetingchannel[]) => {
        return MeetingchannelData;
      })
    );
  }

}
