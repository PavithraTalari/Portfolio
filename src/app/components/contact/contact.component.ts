import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  standalone: false,
})
export class ContactComponent {
  form = { name: '', email: '', message: '' };
  sent = false;

  contactLinks = [
    {
      label: 'GitHub',
      display: 'talari-pavithra',
      href: 'https://github.com/PavithraTalari',
      icon: 'code',
    },
    {
      label: 'LinkedIn',
      display: 'TalariPavithra',
      href: 'https://www.linkedin.com/in/talari-pavithra-3a75ab2b8',
      icon: 'work',
    },
    {
      label: 'Email',
      display: 'talaripavithra8919@gmail.com',
      href: 'mailto:talaripavithra8919@gmail.com',
      icon: 'mail',
    },
  ];

  onSubmit() {
    this.sent = true;
    this.form = { name: '', email: '', message: '' };
    setTimeout(() => (this.sent = false), 5000);
  }
}
