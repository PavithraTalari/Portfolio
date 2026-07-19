import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.component.html',
  standalone: false,
})
export class HeroComponent {
  techStack = ['Python','Java','JavaScript','Angular','Django','TypeScript','MySQL','HTML', 'CSS', 'Git', 'GitHub'];
  
  getTagColor(index: number): string {
    const colors = [
      'bg-pink-100 text-pink-800 border border-pink-300',
      'bg-red-100 text-red-800 border border-red-300',
      'bg-yellow-100 text-yellow-800 border border-yellow-300',
      'bg-orange-100 text-orange-800 border border-orange-300',
      'bg-cyan-100 text-cyan-800 border border-cyan-300',
      'bg-green-100 text-green-800 border border-green-300',
      'bg-blue-100 text-blue-800 border border-blue-300',
      'bg-purple-100 text-purple-800 border border-purple-300',
      'bg-violet-100 text-violet-800 border border-violet-300',
      'bg-red-100 text-red-800 border border-red-300',
      'bg-amber-100 text-amber-800 border border-amber-300',
    ];
    return colors[index % colors.length];
  }
}
