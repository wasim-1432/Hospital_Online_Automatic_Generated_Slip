# Dr. Abul Kalam Memorial Hospital  
### Appointment Booking System (2025 Modern Edition)

A beautiful, fully responsive, single-page web app for booking doctor appointments and instantly generating a stylish pocket-size PDF slip.

Live Demo: https://abul-kalam-hospital-appointment.netlify.app  
(Just open in any browser – works offline too!)

## Features

- Modern glassmorphism + gradient UI (2025 design)
- Fully responsive – looks perfect on mobile, tablet & desktop
- Hospital name & location prominently displayed
- Doctor selection dropdown
- Clean time-slot grid with visual selection
- One-click booking + instant PDF generation
- Pocket-size professional PDF slip (100×140 mm)
- PDF layout:
  - Hospital name at top (blue header)
  - Doctor’s name big & bold (first thing visible)
  - Patient name, date & time clearly highlighted
  - Instructions & generated timestamp
- No backend, no database – 100% client-side (works offline)
- Zero dependencies except jsPDF (loaded from CDN)

## How to Use

1. Clone or download this repository
2. Open `index.html` in any browser (Chrome recommended for best PDF)
3. Fill patient name → choose date → select time slot → choose doctor → click **"Book Appointment & Download Slip"**
4. PDF automatically downloads with a clean, professional hospital slip
5. All bookings also appear below in the "Today's Booked Appointments" list

## Files

- `index.html` – Main page
- `styles.css` – Ultra-modern responsive styling
- `script.js` – Booking logic + beautiful PDF generation

## Customization (Easy!)

Want to change anything? Just edit these lines:

```html
<!-- Hospital Name & Location -->
<h1>Dr. Abul Kalam Memorial Hospital</h1>
<p>Shohratgarh, Siddharthnagar (U.P.)</p>

// Add or remove doctors
<option value="Dr. New Doctor">Dr. New Doctor</option>

// Change available time slots
const timeSlots = ["09:00 AM", "10:00 AM", ...];
