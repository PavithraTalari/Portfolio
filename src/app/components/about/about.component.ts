import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  standalone: false,
})
export class AboutComponent {
  stats = [
    { value: '3+', label: 'Years Coding' },
    { value: '10+', label: 'Projects' },
    { value: '8+', label: 'Technologies' },
  ];

  whyHire = [
    'Passionate about building elegant digital solutions with cutting-edge tech stacks.',
    'Strong foundations in Data Structures, Algorithms, and System Design.',
    'Full-cycle developer — from database design to pixel-perfect UI.',
    'Fast learner who thrives in collaborative, fast-paced environments.',
    'Clean, maintainable code with a focus on performance and scalability.',
    'Committed to delivering reliable, user-focused products with attention to detail.',
    'Always eager to turn ideas into polished, practical experiences.',
  ];
}
