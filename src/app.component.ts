import { Component, OnInit } from '@angular/core';
import { XenoService } from './xeno.service';
import { XenoRecording } from './xeno-recording.model';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {

  title = 'Aves de Guatemala - Xeno-canto';
  recordings: XenoRecording[] = [];
  loading = false;
  error: string | null = null;

  constructor(private xenoService: XenoService) {}

  ngOnInit(): void {
    this.loadRecordings();
  }

  loadRecordings(): void {
    this.loading = true;
    this.error = null;
    this.xenoService.getGuatemalaRecordings().subscribe({
      next: (response) => {
        this.recordings = response.recordings;
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.error = 'Ocurrió un error al cargar los datos.';
        this.loading = false;
      }
    });
  }

  getSpeciesName(rec: XenoRecording): string {
    return `${rec.gen} ${rec.sp}`.trim();
  }

  getAudioUrl(rec: XenoRecording): string {
    // El campo "file" suele venir como "//xeno-canto.org/....mp3"
    if (rec.file.startsWith('//')) {
      return 'https:' + rec.file;
    }
    return rec.file;
  }
}
