# TAH Holidays Travel Website

A responsive travel agency website built for **TAH Holidays**, a Bangalore Whitefield based travel brand. The site presents destination packages, India tours, theme packages, contact options, WhatsApp/call actions, and SEO-friendly brand information.

## Overview

This project is a React + Vite single-page application. It uses React Router for page navigation and local image assets for destination pages, offers, theme packages, and the home hero carousel.

Current brand details used across the site:

- Brand: `TAH Holidays`
- Location: `Whitefield, Bangalore, Karnataka, India`
- Phone / WhatsApp: `84317 89680`
- Email: `inceprince92@gmail.com`
- Developed by: `Prince Singh`
- Copyright year: `2025`

## Features

- Full-screen animated home hero carousel
- Sticky light glass-style navbar with TAH Holidays branding
- Popular destination sections
- Trending travel offers
- India exploration cards
- Family and honeymoon theme packages
- Dedicated destination pages for Dubai, Thailand, Bali, Singapore, Australia, Europe, Turkey, Mauritius, Maldives, Japan, New Zealand, Malaysia, Vietnam, and more
- India pages for Ladakh, North Sea, Nepal, Andaman, Kashmir, Goa, and Kerala
- Contact form with WhatsApp inquiry redirect
- Floating call and WhatsApp action button
- Footer with contact details, address, and developer credit
- SEO title, meta description, favicon, and social preview tags

## Tech Stack

- React 19
- Vite 7
- React Router DOM
- Component-level CSS files
- ESLint

## Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Vite will show a local URL, usually:

```text
http://localhost:5173/
```

## Available Scripts

```bash
npm run dev
npm run build
npm run preview
npm run lint
```

## Project Structure

```text
Travel-Website-main/
  index.html
  package.json
  vite.config.js
  src/
    App.jsx
    App.css
    main.jsx
    index.css
    assets/
      tah-brand.svg
      tah-favicon.svg
      landing-page/
      explore-destination/
      explore-india/
      trending-offers/
      images-*/
    components/
      Navbar.jsx
      Footer.jsx
      PopularDestinations.jsx
      TrendingOffers.jsx
      ExploreDestinations.jsx
      ExploreIndia.jsx
      TripPictures.jsx
      ContactForm.jsx
      Contact.jsx
      AboutUs.jsx
      WhyTAHHolidays.jsx
      ThemePackages/
    Destinations/
    ExploreIndia/
```

## Main Routes

```text
/                         Home
/about                    About page
/contact                  Contact page
/theme-packages/family    Family package
/theme-packages/honeymoon Honeymoon package
/dubai                    Dubai
/thailand                 Thailand
/bali                     Bali
/singapore                Singapore
/australia                Australia
/europe                   Europe
/turkey                   Turkey
/mauritius                Mauritius
/maldives                 Maldives
/japan                    Japan
/newzealand               New Zealand
/malaysia                 Malaysia
/vietnam                  Vietnam
/ladakh                   Ladakh
/northsea                 North Sea
/nepal                    Nepal
/andaman                  Andaman
/kashmir                  Kashmir
/goa                      Goa
/kerala                   Kerala
```

## Editing Guide

- Logo: `src/assets/tah-brand.svg`
- Favicon: `src/assets/tah-favicon.svg`
- SEO tags: `index.html`
- Home routes and hero carousel: `src/App.jsx`
- Navbar: `src/components/Navbar.jsx` and `src/components/Navbar.css`
- Footer contact details: `src/components/Footer.jsx`
- Floating phone/WhatsApp: `src/components/CallButton.jsx`
- Contact inquiry form: `src/components/ContactForm.jsx`
- Destination cards: `src/components/PopularDestinations.jsx`, `TrendingOffers.jsx`, `ExploreDestinations.jsx`, `ExploreIndia.jsx`
- Destination pages: `src/Destinations/` and `src/ExploreIndia/`

## Build And Deployment

Create a production build:

```bash
npm run build
```

The production output is generated in:

```text
dist/
```

Upload the `dist/` folder to your hosting provider such as Netlify, Vercel, GitHub Pages, Hostinger, or cPanel static hosting.

## Maintenance Checklist

- Run `npm run build` before deployment
- Check navbar links after adding a new page
- Keep contact details consistent in navbar, footer, contact page, and SEO
- Compress large images before adding them to `src/assets`
- Remove unused images after replacing page content
- Keep `.env` only if the app starts using real environment variables

## Author

Developed by **Prince Singh** for **TAH Holidays**.
