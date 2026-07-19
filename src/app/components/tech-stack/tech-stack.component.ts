import { Component, OnInit } from '@angular/core';

interface TechSkill {
  name: string;
  proficiency: number; // 0-100
  category: 'frontend' | 'backend' | 'tools';
}

type SkillCategory = 'frontend' | 'backend' | 'tools';

@Component({
  selector: 'app-tech-stack',
  templateUrl: './tech-stack.component.html',
  styleUrls: ['./tech-stack.component.css'],
  standalone: false
})
export class TechStackComponent implements OnInit {
  
  skills: TechSkill[] = [
    // Frontend
    { name: 'Angular', proficiency: 95, category: 'frontend' },
    { name: 'TypeScript', proficiency: 95, category: 'frontend' },
    { name: 'JavaScript', proficiency: 94, category: 'frontend' },
    { name: 'HTML/CSS', proficiency: 98, category: 'frontend' },

    // Backend
    { name: 'Python', proficiency: 92, category: 'backend' },
    { name: 'Django', proficiency: 90, category: 'backend' },
    { name: 'Java', proficiency: 90, category: 'backend' },
    { name: 'MySQL', proficiency: 88, category: 'backend' },
    { name: 'REST APIs', proficiency: 93, category: 'backend' },

    // Tools
    { name: 'Git & GitHub', proficiency: 95, category: 'tools' },
    { name: 'VS Code', proficiency: 96, category: 'tools' },
  ];

  categories: SkillCategory[] = ['frontend', 'backend', 'tools'];
  selectedCategory: SkillCategory = 'frontend';

  // Same palette family used in HeroComponent.getTagColor()
  private colorPalette = [
    { bar: 'bg-pink-100',   border: 'border-pink-300'   },
    { bar: 'bg-red-100',    border: 'border-red-300'    },
    { bar: 'bg-yellow-100', border: 'border-yellow-300' },
    { bar: 'bg-orange-100', border: 'border-orange-300' },
    { bar: 'bg-cyan-100',   border: 'border-cyan-300'   },
    { bar: 'bg-green-100',  border: 'border-green-300'  },
    { bar: 'bg-blue-100',   border: 'border-blue-300'   },
    { bar: 'bg-purple-100', border: 'border-purple-300' },
    { bar: 'bg-violet-100', border: 'border-violet-300' },
    { bar: 'bg-amber-100',  border: 'border-amber-300'  },
  ];

  ngOnInit(): void {
    this.animateSkillBars();
  }

  private animateSkillBars(): void {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-bars');
        }
      });
    });

    const bars = document.querySelectorAll('.skill-bar');
    bars.forEach(bar => observer.observe(bar));
  }

  getFilteredSkills(): TechSkill[] {
    return this.skills.filter(skill => skill.category === this.selectedCategory);
  }

  getSkillColor(index: number): { bar: string; border: string } {
    return this.colorPalette[index % this.colorPalette.length];
  }

  getCategoryLabel(category: string): string {
    const labels: { [key: string]: string } = {
      frontend: 'Frontend',
      backend: 'Backend',
      tools: 'Tools & Platforms'
    };
    return labels[category] || category;
  }

  getCategoryIcon(category: string): string {
    const icons: { [key: string]: string } = {
      frontend: 'palette',
      backend: 'settings',
      tools: 'construction'
    };
    return icons[category] || 'category';
  }
}