import { Component } from '@angular/core';

interface Certificate {
  title: string;
  issuer: string;
  href: string;
  credential: string;
  type: 'image' | 'image';
  image?: string;
}

@Component({
  selector: 'app-certificates',
  templateUrl: './certificates.component.html',
  styleUrls: ['./certificates.component.css'],
  standalone: false,
})
export class CertificatesComponent {
  certificates: Certificate[] = [
    {
      title: 'DSA Using Python & Problem Solving Using C',
      issuer: 'Certificate',
      href: 'assets/certificates/DSAUsingPythonAndProblemSolvingUsingCimg.png',
      credential: 'DSA',
      type: 'image',
      image: 'assets/certificates/DSAUsingPythonAndProblemSolvingUsingCimg.png',
    },
    {
      title: 'C Programming for Engineers Lab',
      issuer: 'Certificate',
      href: 'assets/certificates/CProgrammingForEngineersLabImg.png',
      credential: 'C Programming',
      type: 'image',
      image: 'assets/certificates/CProgrammingForEngineersLabImg.png',
    },
    {
      title: 'Programming Essentials in Python',
      issuer: 'Certificate',
      href: 'assets/certificates/ProgrammingEssentialsInPythonimg.png',
      credential: 'Python Essentials',
      type: 'image',
      image: 'assets/certificates/ProgrammingEssentialsInPythonimg.png',
    },
    {
      title: 'Python Essentials 2',
      issuer: 'Certificate',
      href: 'assets/certificates/PythonEssentials2img.png',
      credential: 'Python Essentials',
      type: 'image',
      image: 'assets/certificates/PythonEssentials2img.png',
    },
    {
      title: 'Python Fullstack Developer Virtual Internship',
      issuer: 'Certificate',
      href: 'assets/certificates/PythonFullstackDeveloperVirtualInternshipimg.png',
      credential: 'Virtual Internship',
      type: 'image',
      image: 'assets/certificates/PythonFullstackDeveloperVirtualInternshipimg.png',
    },
    {
      title: 'Python Programming Lab',
      issuer: 'Certificate',
      href: 'assets/certificates/PythonProgrammingLabimg.png',
      credential: 'Lab Certification',
      type: 'image',
      image: 'assets/certificates/PythonProgrammingLabimg.png',
    },
    {
      title: 'Creating Compelling Reports',
      issuer: 'Certificate',
      href: 'assets/certificates/CreatingCompellingReportsimg.png',
      credential: 'Reporting',
      type: 'image',
      image: 'assets/certificates/CreatingCompellingReportsimg.png',
    },
    {
      title: 'Digital System Design',
      issuer: 'Certificate',
      href: 'assets/certificates/DigitalSystemDesignimg.png',
      credential: 'Digital Design',
      type: 'image',
      image: 'assets/certificates/DigitalSystemDesignimg.png',
    },
  ];

  // Same palette family used in Hero / Experience sections
  private borderPalette = [
    'border-pink-300',
    'border-red-300',
    'border-yellow-300',
    'border-orange-300',
    'border-cyan-300',
    'border-green-300',
    'border-blue-300',
    'border-purple-300',
    'border-violet-300',
    'border-amber-300',
  ];

  getCertBorder(index: number): string {
    return this.borderPalette[index % this.borderPalette.length];
  }
}