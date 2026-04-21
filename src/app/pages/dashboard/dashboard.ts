import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Navbar } from '../../shared/navbar/navbar';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, RouterLink, Navbar],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard {
  jobs = [
    { rank: 1, score: 9.1, title: 'Senior .NET Engineer', company: 'Stripe', location: 'Remote', salary: '$140,000–$170,000', posted: '3 hours ago', status: 'new',
      reason: 'Strong match on all 5 must-have skills. Stripe is remote-first and pays above your $120k floor. The role is exactly senior level with Azure explicitly required.',
      chips: [{label:'C#',match:'matched'},{label:'.NET',match:'matched'},{label:'Azure',match:'matched'},{label:'SQL',match:'matched'},{label:'Remote',match:'matched'}] },
    { rank: 2, score: 8.4, title: 'Lead Backend Developer', company: 'Shopify', location: 'Remote', salary: '$130,000–$155,000', posted: '1 hour ago', status: 'new',
      reason: '4 of 5 skills matched. Lead title is equivalent to Senior in responsibilities. Shopify uses .NET for core payments. GCP instead of Azure is a minor gap.',
      chips: [{label:'C#',match:'matched'},{label:'.NET',match:'matched'},{label:'SQL',match:'matched'},{label:'Remote',match:'matched'},{label:'Azure',match:'unmatched'}] },
    { rank: 3, score: 7.2, title: '.NET Developer', company: 'Microsoft', location: 'Hybrid — Chicago, IL', salary: '$110,000–$145,000', posted: 'Yesterday', status: 'new',
      reason: 'All technical skills match perfectly. Scored lower because role is hybrid not remote, and salary ceiling is near your minimum threshold.',
      chips: [{label:'C#',match:'matched'},{label:'.NET',match:'matched'},{label:'Azure',match:'matched'},{label:'SQL',match:'matched'},{label:'Hybrid',match:'partial'}] },
    { rank: 4, score: 6.8, title: 'Backend Engineer (.NET)', company: 'Cloudflare', location: 'Remote', salary: '$120,000–$150,000', posted: 'Yesterday', status: 'new',
      reason: 'Good skill overlap. Cloudflare is fully remote and values distributed systems. Role skews toward infrastructure which is slightly outside your target.',
      chips: [{label:'C#',match:'matched'},{label:'.NET',match:'matched'},{label:'Remote',match:'matched'},{label:'SQL',match:'partial'},{label:'Azure',match:'unmatched'}] },
  ];

  showFeedback: number | null = null;
  savedJobs = new Set<number>();

  toggleSave(rank: number) { this.savedJobs.has(rank) ? this.savedJobs.delete(rank) : this.savedJobs.add(rank); }
  openFeedback(rank: number) { this.showFeedback = rank; }
  closeFeedback() { this.showFeedback = null; }
  isSaved(rank: number) { return this.savedJobs.has(rank); }
  scoreWidth(s: number) { return `${s * 10}%`; }
}
