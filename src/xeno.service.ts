import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { XenoResponse } from './xeno-recording.model';

@Injectable({
  providedIn: 'root'
})
export class XenoService {

  private baseUrl = 'https://xeno-canto.org/api/2/recordings';

  constructor(private http: HttpClient) {}

  getGuatemalaRecordings(): Observable<XenoResponse> {
    const url = `${this.baseUrl}?query=cnt:guatemala`;
    return this.http.get<XenoResponse>(url);
  }
}
