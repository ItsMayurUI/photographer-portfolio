import { Component } from '@angular/core';

@Component({
  selector: 'app-portfolio',
  templateUrl: './portfolio.component.html',
  styleUrls: ['./portfolio.component.css']
})
export class PortfolioComponent {

  selectedCategory: string = 'all';

  portfolioItems = [
    { image: 'assets/images/home/featured/wedding.jpg', category: 'wedding' },
    { image: 'assets/images/home/featured/prewedding.webp', category: 'prewedding' },
    { image: 'assets/images/home/featured/event.jpg', category: 'event' },
    { image: 'assets/images/home/featured/maternity.avif', category: 'baby' },
    { image: 'assets/images/home/featured/baby.webp', category: 'baby' },
    { image: 'assets/images/home/featured/carporate.jpg', category: 'event' }
  ];

  get filteredItems() {
    if (this.selectedCategory === 'all') {
      return this.portfolioItems;
    }
    return this.portfolioItems.filter(
      item => item.category === this.selectedCategory
    );
  }

  filterCategory(category: string) {
    this.selectedCategory = category;
  }

  selectedImage: string = '';

  openImage(image: string) {
    this.selectedImage = image;
  }
}