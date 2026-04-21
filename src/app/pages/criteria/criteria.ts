import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Navbar } from '../../shared/navbar/navbar';

@Component({
  selector: 'app-criteria',
  imports: [CommonModule, FormsModule, Navbar],
  templateUrl: './criteria.html',
  styleUrl: './criteria.scss',
})
export class Criteria {
  saved = false;
  role = 'Senior .NET Developer';
  level = 'senior';
  workLocation = 'remote';
  locations = ['Chicago, IL', 'Remote'];
  salaryMin = 120000;
  salaryMax = 160000;
  mustSkills = ['C#', '.NET', 'Azure', 'SQL'];
  niceSkills = ['React', 'Docker'];
  alertFrequency = 'twice';
  minScore = '7';
  newSkill = ''; newNice = ''; newLoc = '';

  addSkill() { if (this.newSkill.trim()) { this.mustSkills.push(this.newSkill.trim()); this.newSkill=''; } }
  removeSkill(i: number) { this.mustSkills.splice(i,1); }
  addNice() { if (this.newNice.trim()) { this.niceSkills.push(this.newNice.trim()); this.newNice=''; } }
  removeNice(i: number) { this.niceSkills.splice(i,1); }
  addLoc() { if (this.newLoc.trim()) { this.locations.push(this.newLoc.trim()); this.newLoc=''; } }
  removeLoc(i: number) { this.locations.splice(i,1); }
  save() { this.saved = true; setTimeout(() => this.saved = false, 2500); }
}
