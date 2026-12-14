# Little Lemon Table Booking Web Application

A responsive, accessible React web application built for the Meta Front-End Developer Capstone project, enabling guests of **Little Lemon** to reserve tables online with real-time slot updates, client-side validation, and instant confirmation.

## Key Features
- **Interactive Table Reservation Form:** Select reservation date, dynamically generated time slots, party size (1–10 guests), occasion, and contact details.
- **Client-Side Validation & Edge-Case Handling:** Prevents past-date bookings, validates email/phone formats and guest limits, and displays accessible inline error alerts (`role="alert"`).
- **Accessibility & Semantic HTML5:** Uses semantic landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`), explicit `<label htmlFor>` associations, and ARIA attributes (`aria-required`, `aria-invalid`, `aria-live`).
- **Responsive Brand UI:** Styled with Little Lemon's signature olive green (`#495E57`) and lemon yellow (`#F4CE14`) palette across mobile and desktop viewports.
- **Unit Testing:** Includes Jest and React Testing Library tests covering rendering, reducer/API time-slot updates, form validation, and booking confirmation.

## Setup & Installation
1. Clone the repository:
   ```bash
   git clone <your-github-repo-url>
   cd little-lemon-booking