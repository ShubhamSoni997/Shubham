// src/app/app.ts

import { Component, Inject, Renderer2, OnInit, PLATFORM_ID } from '@angular/core'; // <-- ADDED PLATFORM_ID
import { CommonModule, DOCUMENT, isPlatformBrowser } from '@angular/common'; // <-- ADDED isPlatformBrowser
import { Title, Meta } from '@angular/platform-browser';
import * as AOS from 'aos';

// Import Modules
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

// Import Your New Components
import { HeaderComponent } from './components/header/header';
import { HeroComponent } from './components/hero/hero';
import { AboutComponent } from './components/about/about';
import { SkillsComponent } from './components/skills/skills';
import { ExperienceComponent } from './components/experience/experience';
import { ProjectsComponent } from './components/projects/projects';
import { EducationComponent } from './components/education/education';
import { ContactComponent } from './components/contact/contact';
import { FooterComponent } from './components/footer/footer';

@Component({
  selector: 'app-root',
  standalone: true,
  
  imports: [
    CommonModule,
    // RouterOutlet was removed in the previous step
    FontAwesomeModule,
    
    HeaderComponent,
    HeroComponent,
    AboutComponent,
    SkillsComponent,
    ExperienceComponent,
    ProjectsComponent,
    EducationComponent,
    ContactComponent,
    FooterComponent
  ],
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class AppComponent implements OnInit {
  private isDark = true;

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object, // <-- ADDED THIS LINE
    private renderer: Renderer2,
    @Inject(DOCUMENT) private document: Document,
    private title: Title,
    private meta: Meta
  ) {}

  ngOnInit() {
    
    // --- THIS IS THE FIX ---
    // Only initialize AOS if we are in the browser
    if (isPlatformBrowser(this.platformId)) {
      AOS.init({
        duration: 1000,
        once: true,
      });
    }
    // --- END OF FIX ---
    
    // Set SEO Tags
    this.title.setTitle('Shubham Soni - .NET Software Engineer');
    this.meta.addTag({
      name: 'description',
      content: 'Portfolio for Shubham Soni, a .NET Software Engineer with expertise in ASP.NET Core, C#, and SQL Server.'
    });
  }

  // Theme Toggle Function
  toggleTheme() {
    this.isDark = !this.isDark;
    if (this.isDark) {
      this.renderer.removeClass(this.document.body, 'light-theme');
    } else {
      this.renderer.addClass(this.document.body, 'light-theme');
    }
  }
}
