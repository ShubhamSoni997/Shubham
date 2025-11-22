// src/app/components/footer/footer.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

// Import FontAwesome
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faArrowUp } from '@fortawesome/free-solid-svg-icons';
import { faGithub, faLinkedin } from '@fortawesome/free-brands-svg-icons';
import { faEnvelope } from '@fortawesome/free-solid-svg-icons';
import { Data } from '../../services/data'; // <-- Import Data service

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, FontAwesomeModule],
  templateUrl: './footer.html',
  styleUrls: ['./footer.scss']
})
export class FooterComponent {
  // Icons
  faGithub = faGithub;
  faLinkedin = faLinkedin;
  faArrowUp = faArrowUp;
  faEnvelope = faEnvelope;

  email: string;
  phone: string;
  githubUrl: string;
  linkedinUrl: string;
  
  constructor(private data: Data) {

    // 4. Get the data from the service
    this.email = this.data.Email;
    this.phone = this.data.Phone;
    this.githubUrl = this.data.githubUrl;
    this.linkedinUrl = this.data.linkedinUrl;
  }
  // Get current year for copyright
  currentYear = new Date().getFullYear();

  // Back to top function
  scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}