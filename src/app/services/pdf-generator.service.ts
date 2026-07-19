import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class PdfGeneratorService {

  // Path to your actual resume file — place it in src/assets/
  private readonly resumeUrl = '../../assets/Resume.pdf';
  private readonly resumeFileName = 'Talari_Pavithra_Resume.pdf';

  constructor() { }

  downloadResume(): void {
    const element = document.createElement('a');
    element.setAttribute('href', this.resumeUrl);
    element.setAttribute('download', this.resumeFileName);
    element.setAttribute('target', '_blank');
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  }
}