import { Component } from '@angular/core';

@Component({
  selector: 'app-experience',
  templateUrl: './experience.component.html',
  standalone: false,
})
export class ExperienceComponent {
  categories = [
    {
      title: 'Languages',
      bgColor: 'bg-purple-100 border border-purple-300',
      textColor: 'text-purple-900',
      items: [
        { name: 'Java', icon: 'coffee' },
        { name: 'JavaScript', icon: 'javascript' },
        { name: 'Python', icon: 'bug_report' },
        { name: 'TypeScript', icon: 'code_blocks' },
        { name: 'HTML', icon: 'html' },
        { name: 'CSS', icon: 'brush' },
      ],
    },
    {
      title: 'Libraries & Frameworks',
      bgColor: 'bg-teal-100 border border-teal-300',
      textColor: 'text-teal-900',
      items: [
        { name: 'Angular', icon: 'change_history' },
        { name: 'Django', icon: 'settings' },
        { name: 'REST APIs', icon: 'http' },
      ],
    },
    {
      title: 'Databases',
      bgColor: 'bg-blue-100 border border-blue-300',
      textColor: 'text-blue-900',
      items: [
        { name: 'MySQL', icon: 'database' },
      ],
    },
    {
      title: 'Tools',
      bgColor: 'bg-amber-100 border border-amber-300',
      textColor: 'text-amber-900',
      items: [
        { name: 'Git', icon: 'merge_type' },
        { name: 'GitHub', icon: 'source' },
        { name: 'VS Code', icon: 'editor_choice' },
      ],
    },
  ];
}