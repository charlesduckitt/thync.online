import { Component, OnInit, AfterViewInit } from '@angular/core';
import { trigger, transition, style, animate, query, stagger } from '@angular/animations';

@Component({
  selector: 'app-services',
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.scss'],
  animations: [
    trigger('processAnimation', [
      transition(':enter', [
        query('.process-step', [
          style({ opacity: 0, transform: 'translateX(-50px)' }),
          stagger(200, [
            animate('600ms cubic-bezier(0.4, 0, 0.2, 1)', 
              style({ opacity: 1, transform: 'translateX(0)' })
            )
          ])
        ], { optional: true })
      ])
    ])
  ]
})
export class ServicesComponent implements OnInit, AfterViewInit {
  
  processSteps = [
    {
      number: 1,
      title: 'Discovery & Strategic Alignment',
      description: 'We begin by immersing in your business: operations, goals, constraints. What pains you now, what holds potential. We then define what success looks like: metrics, timelines, milestones. No vague promises.',
      icon: '♔'
    },
    {
      number: 2,
      title: 'Design & Technical Architecture',
      description: 'Once the problem is clear, we plan the solution: system layout, data flows, tech stack, UI/UX wireframes. We build prototypes where needed. The aim is clarity: you see what will happen and why.',
      icon: '♕'
    },
    {
      number: 3,
      title: 'Build & Integration',
      description: 'Code, integrations, content, APIs. Everything is developed with testable steps, version control, security checks. We bring pieces together iteratively—so you can see, critique, adjust along the way.',
      icon: '♖'
    },
    {
      number: 4,
      title: 'Refinement, Testing & Optimization',
      description: 'We test for real-world situations, across devices, loads, failure modes. We fine-tune performance. We harden security. We optimize for discoverability (SEO) and usability. We rarely settle for "good enough."',
      icon: '♗'
    },
    {
      number: 5,
      title: 'Launch & Post-Launch Support',
      description: 'Going live has risks. We manage deployment carefully, ensure rollback plans, monitor system behaviour. Post-launch, we offer support, maintenance, performance monitoring. If something breaks or needs to evolve, we adapt.',
      icon: '♘'
    }
  ];
  
  constructor() { }

  ngOnInit(): void {
  }
  
  ngAfterViewInit(): void {
    this.observeElements();
  }
  
  private observeElements(): void {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1 });
    
    const elements = document.querySelectorAll('.fade-in');
    elements.forEach(el => observer.observe(el));
  }

  trackByStep(index: number, item: any): number {
    return item.number;
  }
}