import { Component, HostListener, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ThemeService } from '../../services/theme.service';
import { PdfGeneratorService } from '../../services/pdf-generator.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  standalone: false,
})
export class HeaderComponent implements OnInit {
  scrolled = false;
  menuOpen = false;
  activeSection = 'Home';
  isDarkMode = false;

  navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'Certificates', href: '#certificates' },
    { label: 'Contact', href: '#contact' },
  ];

  constructor(
    public themeService: ThemeService,
    public pdfService: PdfGeneratorService
  ) {}

  ngOnInit(): void {
    this.themeService.darkMode$.subscribe((isDark) => {
      this.isDarkMode = isDark;
    });
  }

  toggleTheme(): void {
    this.themeService.toggleTheme();
  }

  downloadResume(): void {
    this.pdfService.downloadResume();
  }

  @HostListener('window:scroll', [])
  onScroll() {
    this.scrolled = window.scrollY > 10;
  }
}
