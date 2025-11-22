// src/app/components/experience/experience.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

// Define an interface for the job (good practice)
interface WorkItem {
  title: string;
  company: string;
  period: string;
  description: string;
  duration?: string; // We will calculate this
}

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './experience.html',
  styleUrls: ['./experience.scss']
})
export class ExperienceComponent implements OnInit {

  // Your updated work history
  workHistory: WorkItem[] = [
    {
      title: 'Senior Software Engineer',
      company: 'Dataabsolute Technologies Pvt. Ltd., Jaipur',
      period: 'August 2025 - Current',
      description: 'working in Genus power Technologis as a client work on Meter data management'
    },
    {
      title: 'Software Engineer',
      company: 'Dev Information Technologies Limited, Jaipur',
      period: 'Feb 2024 - Sep 2025',
      description: 'Developed and modified dot net core API and Angular type Script for (NOC) No Objection Certificate to private college noc can be issued '
    },
    {
      title: 'Software Developer',
      company: 'Vertexplus Technologies Private Limited, Jaipur',
      period: 'Jan 2022 - Dec 2023',
      description: 'Developed various projects including PMS, CRM, and Oltersun using Asp.net MVC and Asp.net Core.'
    },
    {
      title: 'Internship Trainee',
      company: 'Vertexplus Technologies Private Limited, Jaipur',
      period: 'Sep 2021 - Dec 2021',
      description: 'Developed various Demo projects including User Management System, UI Dashboard, E-Commerce site using MVC and ASP.NET Core.'
    }
  ];

  // This function will run when the component loads
  ngOnInit() {
    this.workHistory.forEach(job => {
      job.duration = this.calculateDuration(job.period);
    });
  }

  // New function to calculate duration
  calculateDuration(period: string): string {
    const [startDateStr, endDateStr] = period.split(' - ');
    
    const startDate = new Date(startDateStr);
    let endDate: Date;

    if (endDateStr.toLowerCase() === 'current') {
      endDate = new Date(); // Use today's date
    } else {
      endDate = new Date(endDateStr);
    }

    // Calculate the difference in months
    let months = (endDate.getFullYear() - startDate.getFullYear()) * 12;
    months -= startDate.getMonth();
    months += endDate.getMonth();
    
    // Handle edge case for partial months (e.g., Feb to Feb is 0, should be 1)
    if (months <= 0) {
      months = 1;
    } else {
      months += 1; // Add 1 to be inclusive
    }

    const years = Math.floor(months / 12);
    const remainingMonths = months % 12;

    if (years > 0 && remainingMonths > 0) {
      return `${years} yr ${remainingMonths} mos`;
    } else if (years > 0) {
      return `${years} yr${years > 1 ? 's' : ''}`;
    } else {
      return `${remainingMonths} mo${remainingMonths > 1 ? 's' : ''}`;
    }
  }
}
