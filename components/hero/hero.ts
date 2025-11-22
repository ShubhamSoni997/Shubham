import { Component, OnInit } from '@angular/core'; // <-- Import OnInit
import { CommonModule } from '@angular/common';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faGithub, faLinkedin } from '@fortawesome/free-brands-svg-icons';
import { faEnvelope } from '@fortawesome/free-solid-svg-icons';
import { Data } from '../../services/data';
import { HttpClient } from '@angular/common/http'; // <-- Import HttpClient

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule, FontAwesomeModule],
  templateUrl: './hero.html',
  styleUrls: ['./hero.scss']
})
export class HeroComponent implements OnInit { // <-- Implement OnInit
  // Social Icons
  faGithub = faGithub;
  faLinkedin = faLinkedin;
  faEnvelope = faEnvelope;

  // --- Image URLs ---
  // This will hold the URL from the GitHub API
  githubProfileImageUrl: string | null = null;
  // This is your local fallback image
  localProfileImageUrl = 'assets/profile.jpg';
  
  // --- Data from Service ---
  emailUrl: string;
  linkedinUrl: string;
  githubUrl: string;
  private githubUsername: string;

  constructor(
    private data: Data,
    private http: HttpClient // <-- Inject HttpClient
  ) {
    // Get the data from the service
    this.emailUrl = this.data.emailUrl; // (Assuming service has 'emailUrl')
    this.linkedinUrl = this.data.linkedinUrl;
    this.githubUrl = this.data.githubUrl;
    this.githubUsername = this.data.githubUsername; // (Assuming service has 'githubUsername')
  }

  // --- This method runs when the component loads ---
  ngOnInit(): void {
    this.fetchGitHubProfile();
  }

  fetchGitHubProfile(): void {
    if (!this.githubUsername) {
      console.error('GitHub username is not set in the data service.');
      return;
    }
    
    const apiUrl = `https://api.github.com/users/${this.githubUsername}`;

    this.http.get<any>(apiUrl).subscribe({
      next: (data) => {
        // Success! Save the live image URL
        this.githubProfileImageUrl = data.avatar_url;
      },
      error: (err) => {
        // If it fails, we'll just use the local image
        console.error('Could not fetch GitHub profile:', err);
      }
    });
  }
}