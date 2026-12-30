# Service Catalog, Favorites & Booking Flow

A responsive beauty and wellness service catalog with favorites, a booking cart, a service details page, and a validated multi-step booking form. Built for the Matrixo Software Technology PLC frontend assessment (Track B).

- Live preview: https://service-catalog-favorites-booking-f-five.vercel.app/
- Repository: https://github.com/Mettina/Service-Catalog-Favorites-Booking-Flow

## Features

**Catalog**
- 24 services in 6 categories, loaded asynchronously, with loading, error (with a retry button), and empty states
- Category list with a count for each category, keyword search (name and description), and a price-range filter in ETB (negative values are blocked)
- Sorting by Featured, Price (Low to High), Price (High to Low), and Newest
- Reusable service cards with a photo, price in ETB, and duration, in a responsive grid
- Service details page at `/services/[id]` with a photo, price, duration, description, a "Book now" button, and related services from the same category

**Favorites and booking cart**
- Favorite toggle on every card, plus a favorites drawer with "Move to booking" and a "Continue to booking" shortcut
- Booking cart drawer with quantity changes, item removal, and automatic totals
- Favorites and the cart are saved in localStorage, so they survive a page refresh

**Booking form**
- Three steps with a progress tracker: Details (full name, phone, email), Date and time (a date plus time slots), and Payment (payment method with the total), followed by a confirmation
- Validation rules:
  - every field is required
  - the phone must be a valid Ethiopian mobile number (09xxxxxxxx, 07xxxxxxxx, +2519xxxxxxxx, or +2517xxxxxxxx)
  - the email must have a valid format
  - the date must be today or later, and time slots that have already passed today are disabled
  - the booking cart must not be empty
- Errors appear after a person leaves a field, update live while they fix it, and all show when they press Continue or Confirm
- Going back keeps what was typed
- A confirmation summary with a reference number appears after a successful booking, and the cart is cleared

## Tech

Next.js (App Router), React, JavaScript, plain CSS, and lucide-react for icons. Shared state uses React Context and `useReducer`.

## Getting started

1. Clone the repository
2. Install dependencies: `npm install`
3. Start the dev server: `npm run dev`
4. Open http://localhost:3000

Build for production with `npm run build`, then `npm start`.

## Project structure

- `app/` the home page, the service details route (`app/services/[id]`), the layout, and global styles
- `components/` AppShell (header, footer, and drawers shared by every page), ServiceCard, ServiceImage, CategoryTabs, CartDrawer, FavoritesDrawer, BookingForm, SiteHeader, SiteFooter
- `context/` ShopContext (favorites and cart reducer, saved to localStorage) and ServicesContext (loads the services once)
- `hooks/` useServices, which loads the data asynchronously
- `lib/` validateBooking (form validation rules), bookingReference, and brand
- `data/` services.json, the sample data
- `public/images/services/` one photo per service

## How it works

- **Shared state:** favorites and the cart live in one reducer. Components send actions such as `TOGGLE_FAVORITE`, `ADD_TO_CART`, `CHANGE_QUANTITY`, `REMOVE_FROM_CART`, `MOVE_TO_CART`, and `CLEAR_CART`.
- **The cart stores ids and quantities only.** Prices come from the data each time, so totals can never be out of date.
- **Filters and sorting are derived.** The page keeps the filter values in state and computes the visible list from them, rather than storing a second list.
- **Validation** is one function that returns an errors object, and an empty object means the form is valid. Each step checks only its own fields, and the final step re-checks everything.

## Notes

- All services and prices are illustrative sample data, not real offers.
- The brand name is used for demonstration only.
- Authentication and dashboards are outside the scope of this assessment.

