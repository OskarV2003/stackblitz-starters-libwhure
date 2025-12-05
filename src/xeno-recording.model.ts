export interface XenoResponse {
  numRecordings: string;
  numSpecies: string;
  page: number;
  numPages: number;
  recordings: XenoRecording[];
}

export interface XenoRecording {
  id: string;
  gen: string;      // género
  sp: string;       // especie
  en: string;       // nombre común en inglés
  rec: string;      // nombre del que grabó
  cnt: string;      // país
  loc: string;      // lugar
  lat: string;
  lng: string;
  type: string;     // tipo de audio (llamada, canto, etc.)
  length: string;   // duración
  date: string;
  time: string;
  file: string;     // url relativa del archivo de audio
}
