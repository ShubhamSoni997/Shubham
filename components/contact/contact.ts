// src/app/components/contact/contact.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

// Import FontAwesome
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faEnvelope, faPhone } from '@fortawesome/free-solid-svg-icons';
import { faGithub, faLinkedin } from '@fortawesome/free-brands-svg-icons'; // <-- Import brands
import { Data } from '../../services/data'; // <-- Import Data service

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FontAwesomeModule], // <-- Add FontAwesomeModule
  templateUrl: './contact.html',
  styleUrls: ['./contact.scss']
})
export class ContactComponent {
  // Icons (This is the part that was missing)
  faEnvelope = faEnvelope;
  faPhone = faPhone;
  faGithub = faGithub;     // <-- Defines faGithub
  faLinkedin = faLinkedin; // <-- Defines faLinkedin

  // 2. Create variables to hold the data
  email: string;
  phone: string;
  githubUrl: string;
  linkedinUrl: string;

  // 3. Inject the service in the constructor
  constructor(private data: Data) {

    // 4. Get the data from the service
    this.email = this.data.Email;
    this.phone = this.data.Phone;
    this.githubUrl = this.data.githubUrl;
    this.linkedinUrl = this.data.linkedinUrl;
  }
}