import { Component, AfterViewInit } from '@angular/core';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent implements AfterViewInit {

  constructor() { }

  ngAfterViewInit(): void {
    // Scroll glow animation for contact card
    const cards = document.querySelectorAll('.contact-card');
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            // Corrected: add class to entry.target, not entry
            (entry.target as HTMLElement).classList.add('active');
          }
        });
      },
      { threshold: 0.3 }
    );

    cards.forEach(card => observer.observe(card));
  }

  // Optional backend integration method
  sendContact(phone: string, message?: string) {
    // Replace with actual HTTP request
    console.log('Sending contact info', { phone, message });
    alert('Contact info sent successfully!');
  }

}
