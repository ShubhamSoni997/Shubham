import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; // <-- Import for *ngFor

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule], // <-- Add CommonModule here
  templateUrl: './skills.html',
  styleUrls: ['./skills.scss']
})
export class SkillsComponent {
  skills = [
    'Asp.net Core',
    'C#',
    'REST API',
    'Asp.net MVC',
    'Entity framework',
    'SQL Server',
    'Postgrey SQL',
    'MongoDB',
    'Java Script',
    'LINQ',
    'Repository Pattern',
    'Angular Type Script',
  ];
}
