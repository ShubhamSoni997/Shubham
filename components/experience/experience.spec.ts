import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './experience.html',
  styleUrls: ['./experience.scss']
})
export class ExperienceComponent {
  workHistory = [
    {
      title: 'Software Engineer',
      company: 'Diti Software Solution, Jaipur',
      period: 'Feb 2023 - Current',
      description: 'Developed and modified Asp.net web forms and dot net core API for Adani Electricity Mumbai. The system allows internal teams to track and resolve user complaints.'
    },
    {
      title: 'Software Developer',
      company: 'Vertexplus Technologies Private Limited, Jaipur',
      period: 'Jan 2022 - Jan 2023',
      description: 'Developed various projects including PMS, CRM, and Oltersun using Asp.net MVC and Asp.net Core.'
    }
  ];
}