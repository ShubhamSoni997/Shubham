import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects.html',
  styleUrls: ['./projects.scss']
})
export class ProjectsComponent {
  projects = [    
    {
      name: 'Planwork',
      role: 'Jr Team Member (Backend)',
      description: 'An internal CRM for managing employee and company data, including project leads, employee management, and billing.',
      tech: ['Angular', 'Asp.net Core', 'MongoDB', 'Postgresql']
    },
    {
      name: 'No Objection Certificate NOC',
      role: 'Team Member (Full Stack)',
      description: 'A NOC (No Objection Certificate) is a formal legal document issued by an individual, organization, or authority to confirm that they have no objection to a specific action, transaction, or detail mentioned in the certificate. It serves as proof of consent and is used in various contexts, such as confirming a loan is fully repaid, facilitating property transactions, or for immigration and employment purposes. ',
      tech: ['Angular', 'Asp.net Core', 'SQL Server']
    },
    {
      name: 'Kaushal Darpan KD',
      role: 'Team Member (Full Stack)',
      description: 'Kaushal Darpan is a digital platform launched by the Rajasthan Skill and Livelihoods Development Corporation (RSLDC) to make skill development governance more transparent and efficient. It provides a centralized platform for information related to skill training programs, including campus details, eligibility, and job opportunities, with the primary goal of connecting students directly with companies and increasing employment rates. Key features include a database for skill-related information, monitoring of skill development progress, and facilitating direct connections between students and industry. ',
      tech: ['Angular Type Script', 'Asp.net Core', 'SQL Server']
    }
  ];
}
