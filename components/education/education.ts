// src/app/components/education/education.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

// Import FontAwesome
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faGraduationCap } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-education',
  standalone: true,
  imports: [CommonModule, FontAwesomeModule], // Add CommonModule for *ngFor
  templateUrl: './education.html',
  styleUrls: ['./education.scss']
})
export class EducationComponent {
  // Icon
  faGraduationCap = faGraduationCap;

  // Data from your resume
  education = [
    {
      period: '2018 - 2020',
      degree: 'Masters of Computer Application',
      institution: 'Jaipur Engineering College and Research Centre (JECRC), Jaipur'
    },
    {
      period: '2015 - 2018',
      degree: 'Bachelor of Computer Application',
      institution: 'MAHARSHI DAYANAND SARASWATI UNIVERSITY, AJMER'
    },
    {
      period: '2015',
      degree: 'Higher Secondary School',
      institution: 'Rajendra Marg Sr. Sec. School - Bhilwara'
    },
    {
      period: '2013',
      degree: 'Secondary School',
      institution: 'Nehru Public School Bhilwara'
    }
  ];
}
