import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DropdownModule } from 'primeng/dropdown';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { SelectButtonModule } from 'primeng/selectbutton';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-ai-garden',
  standalone: true,
  imports: [CommonModule, DropdownModule, ButtonModule, FormsModule, SelectButtonModule, InputTextModule],
  templateUrl: './ai-garden.component.html',
  styleUrls: ['./ai-garden.component.scss']
})
export class AiGardenComponent {
  lightOptions = ['Low Light', 'Medium Light', 'Bright Indirect', 'Direct Sun'];
  maintenanceLevels = [{label: 'Low', value: 'low'}, {label: 'Medium', value: 'medium'}, {label: 'High', value: 'high'}];
  
  selectedLight = 'Medium Light';
  selectedMaintenance = 'low';
  budget = '';

  isAnalyzing = false;
  showResults = false;

  analyze() {
    this.isAnalyzing = true;
    setTimeout(() => {
      this.isAnalyzing = false;
      this.showResults = true;
    }, 2000);
  }
}
