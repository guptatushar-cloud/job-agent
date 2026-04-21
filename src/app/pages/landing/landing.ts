import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Navbar } from '../../shared/navbar/navbar';

@Component({
  selector: 'app-landing',
  imports: [RouterLink, CommonModule, Navbar],
  templateUrl: './landing.html',
  styleUrl: './landing.scss',
})
export class Landing {
  features = [
    { icon: '🎯', title: 'Hyper-Personalised',  desc: 'AI learns your preferences and gets smarter with every rejection.' },
    { icon: '⚡', title: 'Scans Every 6 Hours', desc: 'Searches 50,000+ listings across Indeed, LinkedIn and RemoteOK.' },
    { icon: '🧠', title: 'AI Reasoning',         desc: 'Every pick includes a plain-English explanation of why it fits.' },
    { icon: '📬', title: 'Zero Noise',           desc: 'Never see the same job twice. Only fresh, relevant matches.' },
    { icon: '💬', title: 'Feedback Loop',        desc: 'Reply "too junior" and the AI adjusts immediately.' },
    { icon: '🔒', title: 'Private & Secure',     desc: 'Your criteria are yours. We never share your data.' },
  ];
  steps = [
    { num: '01', title: 'Set Your Criteria',      desc: 'Role, location, salary, skills. Takes 2 minutes.' },
    { num: '02', title: 'AI Scans Every 6 Hours', desc: 'Agents search Indeed, LinkedIn, RemoteOK automatically.' },
    { num: '03', title: 'Get Your Shortlist',     desc: 'Ranked email with AI reasoning — only jobs worth your time.' },
  ];
}
