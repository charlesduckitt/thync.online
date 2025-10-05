import { Component, OnInit, AfterViewInit } from '@angular/core';
import { trigger, transition, style, animate, query, stagger } from '@angular/animations';

@Component({
  selector: 'app-gallery',
  templateUrl: './gallery.component.html',
  styleUrls: ['./gallery.component.scss'],
  animations: [
    trigger('galleryAnimation', [
      transition(':enter', [
        query('.gallery-item', [
          style({ opacity: 0, transform: 'scale(0.8)' }),
          stagger(100, [
            animate('500ms cubic-bezier(0.4, 0, 0.2, 1)', 
              style({ opacity: 1, transform: 'scale(1)' })
            )
          ])
        ], { optional: true })
      ])
    ])
  ]
})
export class GalleryComponent implements OnInit, AfterViewInit {
  
  galleryItems = [
    {
      title: 'Strategic Chess Thinking',
      category: 'Philosophy',
      image: 'assets/gallery-1.png',
      description: 'The essence of strategic digital engineering - thinking several moves ahead.'
    },
    {
      title: 'Master of the Game',
      category: 'Leadership',
      image: 'assets/gallery-2.png',
      description: 'Commanding the digital battlefield with precision and foresight.'
    },
    {
      title: 'Precision Moves',
      category: 'Execution',
      image: 'assets/gallery-3.png',
      description: 'Every decision calculated, every implementation deliberate.'
    },
    {
      title: 'Time & Strategy',
      category: 'Process',
      image: 'assets/gallery-4.png',
      description: 'Managing time and strategic decisions in complex digital projects.'
    },
    {
      title: 'Elegant Solutions',
      category: 'Design',
      image: 'assets/gallery-5.png',
      description: 'Sophisticated approaches to complex technical challenges.'
    },
    {
      title: 'Collaborative Strategy',
      category: 'Teamwork',
      image: 'assets/gallery-6.png',
      description: 'Working with trusted partners to achieve strategic objectives.'
    }
  ];
  
  selectedCategory = 'All';
  categories = ['All', 'Philosophy', 'Leadership', 'Execution', 'Process', 'Design', 'Teamwork'];
  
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
  
  filterGallery(category: string): void {
    this.selectedCategory = category;
  }
  
  get filteredItems() {
    if (this.selectedCategory === 'All') {
      return this.galleryItems;
    }
    return this.galleryItems.filter(item => item.category === this.selectedCategory);
  }
  
  trackByTitle(index: number, item: any): string {
    return item.title;
  }
}