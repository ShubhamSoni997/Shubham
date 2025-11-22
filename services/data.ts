import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Data {
  githubUsername = 'ShubhamSoni997';
  profileImageUrl = 'assets/profile.jpg';
  profileImageAlt = 'Profile Image';
  Email = 'sonishubham997@gmail.com';
  Phone = '+91 8955186821';
  // Social Links (Update these placeholders)
  githubUrl = `https://github.com/${this.githubUsername}`;
  linkedinUrl = 'https://www.linkedin.com/in/shubham-soni-3a140a198/';
  emailUrl = 'mailto:sonishubham997@gmail.com';
  phoneUrl = 'tel:+91 8955186821';
  constructor() { }
}
