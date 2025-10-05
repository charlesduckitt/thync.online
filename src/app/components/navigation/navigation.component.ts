import { Component, OnInit, HostListener } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { trigger, transition, style, animate } from '@angular/animations';

@Component({
  selector: 'app-navigation',
  templateUrl: './navigation.component.html',
  styleUrls: ['./navigation.component.scss'],
  animations: [
    trigger('navAnimation', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateX(100%)' }),
        animate('600ms cubic-bezier(0.4, 0, 0.2, 1)', 
          style({ opacity: 1, transform: 'translateX(0)' })
        )
      ])
    ])
  ]
})
export class NavigationComponent implements OnInit {
  currentRoute = '';
  isScrolled = false;
  
  navigationItems = [
    { path: '/home', label: 'Home', icon: '♔' },
    { path: '/about', label: 'About', icon: '♕' },
    { path: '/services', label: 'Services', icon: '♖' },
    { path: '/gallery', label: 'Gallery', icon: '♗' },
    { path: '/contact', label: 'Contact', icon: '♘' }
  ];

  constructor(private router: Router) {}

  ngOnInit() {
    this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        this.currentRoute = event.url;
      }
    });
  }

  @HostListener('window:scroll', ['$event'])
  onWindowScroll() {
    this.isScrolled = window.pageYOffset > 50;
  }

  navigateTo(path: string) {
    this.router.navigate([path]);
  }

  isActive(path: string): boolean {
    return this.currentRoute === path || (path === '/home' && this.currentRoute === '/');
  }

  trackByPath(index: number, item: any): string {
    return item.path;
  }
}