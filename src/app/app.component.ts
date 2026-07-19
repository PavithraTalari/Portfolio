import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'portfolio';

  ngAfterViewInit() {
    // Scroll reveal - runs AFTER Angular has rendered all components
    setTimeout(() => {
      const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            e.target.classList.add('visible');
          }
        });
      }, { threshold: 0.08 });

      document.querySelectorAll('.section-reveal').forEach(el => {
        revealObserver.observe(el);
      });
    }, 100);

    // Typewriter effect - runs AFTER Angular has rendered the element
    setTimeout(() => {
      this.runTypewriter();
    }, 600);
  }

  private runTypewriter() {
    const el = document.getElementById('typewriter-text');
    if (!el) return;

    const words = ['Full Stack Developer', 'Software Engineer', 'Problem Solver', 'UI Enthusiast'];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let pauseCounter = 0;

    const tick = () => {
      const currentWord = words[wordIndex];

      if (!isDeleting) {
        charIndex++;
        el.textContent = currentWord.slice(0, charIndex);

        if (charIndex === currentWord.length) {
          // Pause before deleting
          pauseCounter++;
          if (pauseCounter > 15) {
            isDeleting = true;
            pauseCounter = 0;
          }
          setTimeout(tick, 100);
          return;
        }
        setTimeout(tick, 100);
      } else {
        charIndex--;
        el.textContent = currentWord.slice(0, charIndex);

        if (charIndex === 0) {
          isDeleting = false;
          wordIndex = (wordIndex + 1) % words.length;
          setTimeout(tick, 300);
          return;
        }
        setTimeout(tick, 50);
      }
    };

    tick();
  }
}
