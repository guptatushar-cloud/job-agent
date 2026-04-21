import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-onboarding',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './onboarding.html',
  styleUrl: './onboarding.scss',
})
export class Onboarding {
  step = 1;
  totalSteps = 3;

  role = 'Senior .NET Developer';
  level = 'senior';
  employmentType = 'fulltime';
  workLocation = 'remote';
  locations: string[] = ['Chicago, IL', 'Remote'];
  newLocation = '';
  salaryMin = 120000;
  salaryMax = 160000;
  mustHaveSkills: string[] = ['C#', '.NET', 'Azure', 'SQL'];
  niceSkills: string[] = ['React', 'Docker'];
  newSkill = '';
  alertEmail = '';
  alertFrequency = 'twice';

  constructor(private router: Router) {}

  addLocation() { if (this.newLocation.trim()) { this.locations.push(this.newLocation.trim()); this.newLocation = ''; } }
  removeLocation(i: number) { this.locations.splice(i, 1); }
  addSkill() { if (this.newSkill.trim()) { this.mustHaveSkills.push(this.newSkill.trim()); this.newSkill = ''; } }
  removeSkill(i: number) { this.mustHaveSkills.splice(i, 1); }
  next() { if (this.step < this.totalSteps) this.step++; }
  back() { if (this.step > 1) this.step--; }
  finish() { this.router.navigate(['/dashboard']); }
  progressWidth() { return `${(this.step / this.totalSteps) * 100}%`; }
}
