import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Navbar } from '../../shared/navbar/navbar';

@Component({
  selector: 'app-admin',
  imports: [CommonModule, Navbar],
  templateUrl: './admin.html',
  styleUrl: './admin.scss',
})
export class Admin {
  runs = [
    { time:'Today 6:02am',  users:612, found:18432, sent:541, tokens:'284K', cost:'$0.43', status:'ok' },
    { time:'Today 12:02am', users:608, found:21847, sent:489, tokens:'301K', cost:'$0.46', status:'ok' },
    { time:'Yesterday 6pm', users:610, found:19204, sent:512, tokens:'291K', cost:'$0.44', status:'ok' },
    { time:'Yesterday 6am', users:605, found:17902, sent:498, tokens:'278K', cost:'$0.42', status:'ok' },
    { time:'2 days ago 6pm',users:601, found:20314, sent:467, tokens:'296K', cost:'$0.45', status:'warn'},
  ];

  topUsers = [
    { name:'John D.',   email:'john@email.com',   plan:'Pro',  jobs:47, applied:6, joined:'Jan 2025' },
    { name:'Sarah M.',  email:'sarah@email.com',  plan:'Pro',  jobs:38, applied:4, joined:'Feb 2025' },
    { name:'Raj K.',    email:'raj@email.com',    plan:'Free', jobs:21, applied:2, joined:'Mar 2025' },
    { name:'Lisa T.',   email:'lisa@email.com',   plan:'Pro',  jobs:55, applied:9, joined:'Jan 2025' },
    { name:'Mike W.',   email:'mike@email.com',   plan:'Free', jobs:18, applied:1, joined:'Apr 2025' },
  ];

  budgetUsed = 49;
}
