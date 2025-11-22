import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

// Import FontAwesome
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faSun, faMoon } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, FontAwesomeModule], // Import modules here
  templateUrl: './header.html',
  styleUrls: ['./header.scss']
})
export class HeaderComponent {
  @Output() themeToggled = new EventEmitter<void>();
  isDark = true;

  // Icons
  faSun = faSun;
  faMoon = faMoon;

  onToggleClick() {
    this.isDark = !this.isDark;
    this.themeToggled.emit();
  }
}