// src/app/components/contact/contact.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

// Import FontAwesome
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faEnvelope, faPhone } from '@fortawesome/free-solid-svg-icons';
import { faGithub, faLinkedin } from '@fortawesome/free-brands-svg-icons';
import { HeroComponent } from '../hero/hero'; 

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FontAwesomeModule],
  templateUrl: './contact.html',
  styleUrls: ['./contact.scss']
})
export class ContactComponent {
  // Icons
  faEnvelope = faEnvelope;
  faPhone = faPhone;
  faGithub = faGithub;
  faLinkedin = faLinkedin;

  // Your Info
  email = 'sonishubham997@gmail.com';
  phone = '+91 8955186821';

  // Social Links (Update these placeholders)
  githubUrl = '{}';
  linkedinUrl = '#';
}
