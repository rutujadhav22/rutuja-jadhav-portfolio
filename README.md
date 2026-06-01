# Rutuja Jadhav Portfolio

A modern, fully responsive personal portfolio built with React, Vite, Tailwind CSS, Framer Motion, and EmailJS.

## Features

- Premium glassmorphism and gradient UI
- Dark / light mode toggle
- Framer Motion page and section animations
- Smooth scrolling, scroll progress, custom cursor, and back-to-top
- Project cards with modal details
- Direct contact form with validation, loading feedback, and toast feedback
- EmailJS-powered delivery straight to your inbox
- SEO meta tags and accessible structure

## Tech Stack

- React.js + Vite
- Tailwind CSS
- Framer Motion
- Lucide Icons
- EmailJS

## Local Setup

1. Install dependencies:

```bash
npm install
```

2. Add the EmailJS environment variables to `.env` at the repository root:

```bash
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

3. The email flow is centralized in `src/services/emailService.js` and used by `src/components/Contact.jsx`.

4. Start development:

```bash
npm run dev
```

If the Vite dev server has trouble on this Windows environment, the lightweight preview server still serves the portfolio at `http://localhost:5000`.

## Build

```bash
npm run build
```

## Notes

- Update project GitHub and live demo links inside `src/constants/portfolio.js`.
- Replace `public/Rutuja_Jadhav_Resume.pdf` with your final resume file if needed.
- Make sure your EmailJS template maps these fields: `user_name`, `user_email`, `subject`, `message`.
