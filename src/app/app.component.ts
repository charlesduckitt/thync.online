import { Component, OnInit } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { trigger, transition, style, animate, query, stagger } from '@angular/animations';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  animations: [
    trigger('routeAnimation', [
      transition('* <=> *', [
        query(':enter', [
          style({ opacity: 0, transform: 'translateY(50px)' }),
          animate('800ms cubic-bezier(0.4, 0, 0.2, 1)', 
            style({ opacity: 1, transform: 'translateY(0)' })
          )
        ], { optional: true })
      ])
    ])
  ]
})
export class AppComponent implements OnInit {
  title = 'Thync Pro';
  isLoading = true;

  constructor(private router: Router) {}

  ngOnInit() {
    // Simulate initial loading
    setTimeout(() => {
      this.isLoading = false;
    }, 2000);

    // Handle route changes for analytics or other purposes
    this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        // Handle route change if needed
      }
    });
  }

  prepareRoute(outlet: any) {
    return outlet && outlet.activatedRouteData && outlet.activatedRouteData['animation'];
  }
}