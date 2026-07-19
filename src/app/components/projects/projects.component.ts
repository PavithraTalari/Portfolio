import { Component } from '@angular/core';

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  standalone: false,
})
export class ProjectsComponent {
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
  projects = [
    // {
    //   name: 'Rgukt-Game',
    //   description: 'A Virtual RGUKT University Game built using Unity, where players can experience an immersive virtual world of the university campus — exploring buildings, interacting with NPCs, and navigating the environment.',
    //   tags: ['Unity', 'C#', 'Game Dev', '3D'],
    //   image: '../../../assets/images/game.jpeg', // Retro game/tech abstract
    //   siteLink: 'https://github.com/talari-srinivas',
    //   sourceLink: 'https://github.com/talari-srinivas',
    //   status: null,
    // },
    // {
    //   name: 'Code Masters',
    //   description: 'An interactive coding platform designed for practicing algorithmic problems and competing in real-time coding contests. Features problem sets, a live code editor, and leaderboards.',
    //   tags: ['React', 'Node.js', 'MongoDB', 'TypeScript'],
    //   image: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=1600&auto=format&fit=crop', // Code on screen
    //   siteLink: 'https://github.com/talari-srinivas',
    //   sourceLink: 'https://github.com/talari-srinivas',
    //   status: null,
    // },
    {
      name: 'Job Search Platform',
      description: 'A job search platform where candidates can apply for job posts and get matched with opportunities based on their skillset. Includes profile management, job filtering, and application tracking.',
      tags: ['React', 'Express', 'PostgreSQL', 'REST API'],
      image: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?q=80&w=1600&auto=format&fit=crop', // Professional laptop/search
      siteLink: null,
      sourceLink: 'https://github.com/talari-srinivas',
      status: '🚧 Under Processing...',
    },
    {
      name: 'AI Resume Analyzer',
      description: 'A smart resume screening tool that helps recruiters shortlist candidates by analyzing skills, experience, and keywords from uploaded resumes.',
      tags: ['Python', 'FastAPI', 'OpenAI', 'MongoDB'],
      image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1600&auto=format&fit=crop',
      siteLink: null,
      sourceLink: 'https://github.com/talari-srinivas',
      status: '🚧 Under Processing...',
    },
    {
      name: 'Community Learning Hub',
      description: 'A collaborative platform for learners to join study groups, share resources, and track their learning progress through interactive dashboards.',
      tags: ['Angular', 'Node.js', 'MySQL', 'Bootstrap'],
      image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1600&auto=format&fit=crop',
      siteLink: null,
      sourceLink: 'https://github.com/talari-srinivas',
      status: '🚧 Under Processing...',
    },
  ];
}
