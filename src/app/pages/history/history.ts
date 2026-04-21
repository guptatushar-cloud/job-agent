import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Navbar } from '../../shared/navbar/navbar';

@Component({
  selector: 'app-history',
  imports: [CommonModule, Navbar],
  templateUrl: './history.html',
  styleUrl: './history.scss',
})
export class History {
  activeFilter = 'all';
  filters = ['all','saved','applied','not-interested','new'];

  weeks = [
    { label: 'This Week', jobs: [
      { title:'Senior .NET Engineer', company:'Stripe',     location:'Remote',          salary:'$140k–$170k', score:9.1, status:'saved',          day:'Today'     },
      { title:'Lead Backend Dev',     company:'Shopify',    location:'Remote',          salary:'$130k–$155k', score:8.4, status:'applied',         day:'Today'     },
      { title:'.NET Developer',       company:'Microsoft',  location:'Hybrid Chicago',  salary:'$110k–$145k', score:7.2, status:'not-interested',  day:'Today'     },
      { title:'Principal Engineer',   company:'GitHub',     location:'Remote',          salary:'$160k–$200k', score:8.8, status:'saved',           day:'Yesterday' },
      { title:'Backend Engineer',     company:'Cloudflare', location:'Remote',          salary:'$120k–$150k', score:6.8, status:'new',             day:'Yesterday' },
    ]},
    { label: 'Last Week', jobs: [
      { title:'Staff Engineer',       company:'Cloudflare', location:'Remote',          salary:'$170k–$220k', score:9.3, status:'applied',         day:'Mon'       },
      { title:'.NET Dev',             company:'State Farm', location:'On-site Chicago', salary:'$85k–$95k',   score:5.1, status:'not-interested',  day:'Mon'       },
      { title:'Senior Dev',           company:'Twilio',     location:'Remote',          salary:'$125k–$155k', score:7.8, status:'saved',           day:'Tue'       },
    ]},
  ];

  statusLabel: Record<string,string>  = { saved:'💾 Saved', applied:'✓ Applied', 'not-interested':'✗ Not Interested', new:'● New' };
  statusClass: Record<string,string>  = { saved:'badge-blue', applied:'badge-green', 'not-interested':'badge-gray', new:'badge-orange' };

  get filtered() {
    if (this.activeFilter === 'all') return this.weeks;
    return this.weeks.map(w => ({ ...w, jobs: w.jobs.filter(j => j.status === this.activeFilter) })).filter(w => w.jobs.length > 0);
  }
}
