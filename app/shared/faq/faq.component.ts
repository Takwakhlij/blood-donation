import { Component, AfterViewInit } from '@angular/core';

@Component({
  selector: 'app-faq',
  templateUrl: './faq.component.html',
  styleUrls: ['./faq.component.scss']
})
export class FaqComponent implements AfterViewInit {
  ngAfterViewInit() {
    this.initAccordion();
    this.initFilters();
    this.initSearch();
  }

  private initAccordion() {
    const faqCards = document.querySelectorAll('.faq-card');
    faqCards.forEach(card => {
      const question = card.querySelector('.faq-question');
      question?.addEventListener('click', () => {
        card.classList.toggle('active');
      });
    });
  }

  private initFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        // Remove active class from all buttons
        filterBtns.forEach(b => b.classList.remove('active'));
        // Add active class to clicked button
        btn.classList.add('active');
        
        const category = btn.getAttribute('data-category') || 'all';
        this.filterFAQs(category);
      });
    });
  }

  private initSearch() {
    const searchInput = document.getElementById('faq-search');
    searchInput?.addEventListener('input', (e) => {
      const searchTerm = (e.target as HTMLInputElement).value.toLowerCase();
      this.filterFAQsBySearch(searchTerm);
    });
  }

  private filterFAQs(category: string) {
    const faqCards = document.querySelectorAll('.faq-card');
    let hasResults = false;
    
    faqCards.forEach(card => {
      const cardCategory = card.getAttribute('data-category');
      
      if (category === 'all' || cardCategory === category) {
        (card as HTMLElement).style.display = 'block';
        hasResults = true;
      } else {
        (card as HTMLElement).style.display = 'none';
      }
    });
    
    this.toggleNoResultsMessage(!hasResults);
  }

  private filterFAQsBySearch(term: string) {
    const activeFilter = document.querySelector('.filter-btn.active')?.getAttribute('data-category') || 'all';
    const faqCards = document.querySelectorAll('.faq-card');
    let hasResults = false;
    
    faqCards.forEach(card => {
      const cardCategory = card.getAttribute('data-category');
      const question = card.querySelector('h3')?.textContent?.toLowerCase() || '';
      const answer = card.querySelector('.answer-content')?.textContent?.toLowerCase() || '';
      
      const matchesSearch = question.includes(term) || answer.includes(term);
      const matchesFilter = activeFilter === 'all' || cardCategory === activeFilter;
      
      if (matchesSearch && matchesFilter) {
        (card as HTMLElement).style.display = 'block';
        hasResults = true;
        
        // Highlight search term
        if (term.length > 2) {
          this.highlightText(card, term);
        } else {
          this.removeHighlights(card);
        }
      } else {
        (card as HTMLElement).style.display = 'none';
        this.removeHighlights(card);
      }
    });
    
    this.toggleNoResultsMessage(!hasResults);
  }

  private highlightText(card: Element, term: string) {
    this.removeHighlights(card);
    
    const question = card.querySelector('h3');
    const answer = card.querySelector('.answer-content');
    
    if (question) this.highlightElement(question, term);
    if (answer) this.highlightElement(answer, term);
  }

  private highlightElement(element: Element, term: string) {
    const text = element.innerHTML;
    const regex = new RegExp(term, 'gi');
    const highlightedText = text.replace(regex, match => 
      `<span class="highlight">${match}</span>`
    );
    element.innerHTML = highlightedText;
  }

  private removeHighlights(card: Element) {
    const highlights = card.querySelectorAll('.highlight');
    highlights.forEach(highlight => {
      const parent = highlight.parentNode;
      if (parent) {
        parent.textContent = parent.textContent;
      }
    });
  }

  private toggleNoResultsMessage(show: boolean) {
    let noResults = document.querySelector('.no-results');
    
    if (!noResults) {
      noResults = document.createElement('div');
      noResults.className = 'no-results';
      noResults.textContent = 'Aucun résultat trouvé. Essayez d\'autres termes de recherche.';
      document.querySelector('.faq-grid')?.appendChild(noResults);
    }
    
    (noResults as HTMLElement).style.display = show ? 'block' : 'none';
  }
}