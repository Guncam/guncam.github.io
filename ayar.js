// Indirme adresleri buradan degisir. Adres bos birakilirsa dugme "Cok yakinda" yazar.
const SURUM = 'https://github.com/Guncam/guncam.github.io/releases/download/v1.1/';
const AYAR = {
  surum: '1.1',
  kur: { url: SURUM + 'GUNCAM-Setup.exe', mb: 2980 },     // mb: kurulumun indirecegi oyun boyutu
  pc: [{ url: SURUM + 'GUNCAM-Windows-1.zip', mb: 1801 }, { url: SURUM + 'GUNCAM-Windows-2.zip', mb: 1180 }],   // elle kurmak isteyene
  apk: { url: SURUM + 'GUNCAM-Android.apk', mb: 757 }
};
