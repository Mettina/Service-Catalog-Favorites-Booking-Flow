# Service Catalog, Favorites & Booking Flow

A responsive beauty and wellness service catalog with favorites, a booking cart, and a validated booking request form. Built for the Matrixo Software Technology PLC frontend assessment (Track B).

- Live preview: <https://service-catalog-favorites-booking-f.vercel.app/>
- Repository: <https://github.com/Mettina/Service-Catalog-Favorites-Booking-Flow>

## Features

**Catalog**
- Services load asynchronously, with loading, error (with a retry button), and empty states
- 24 services across 6 categories
- Category filter, keyword search (name and description), and price-range filter (ETB)
- Sorting by Featured, Price (Low to High), and Newest
- Reusable service cards showing price in ETB and duration, in a responsive grid

**Favorites and booking cart**
- Favorite toggle on every card, plus a favorites drawer with "Move to booking"
- Booking cart drawer with quantity changes, item removal, and automatic totals
- Favorites and cart are saved in localStorage, so they survive a page refresh

**Booking form**
- Fields: Full Name, Phone Number, Email Address, Preferred Date/Time, Payment Method
- Validation rules:
  - every field is required
  - the phone must be a valid Ethiopian mobile number (09xxxxxxxx, 07xxxxxxxx, or +2519xxxxxxxx / +2517xxxxxxxx)
  - the email must have a valid format
  - the date and time must be in the future
  - the booking cart must not be empty
- Inline errors appear after a person leaves a field, update live while they fix it, and all show on submit
- A confirmation summary with a reference number appears after a successful booking

## Tech

Next.js (App Router), React, JavaScript, and plain CSS. Shared state uses React Context and `useReducer`.

## Getting started

1. Clone the repository
2. Install dependencies: `npm install`
3. Start the dev server: `npm run dev`
4. Open http://localhost:3000

Build for production with `npm run build`, then `npm start`.

## Project structure

- `app/` page, layout, and global styles
- `components/` ServiceCard, CategoryTabs, CartDrawer, FavoritesDrawer, BookingForm
- `context/` ShopContext, the shared store for favorites and cart (reducer)
- `hooks/` useServices, which loads the data asynchronously
- `lib/` validateBooking, the form validation rules
- `data/` services.json, the sample data

## How it works

- **Shared state:** favorites and cart live in one reducer. Components send actions such as `TOGGLE_FAVORITE`, `ADD_TO_CART`, `CHANGE_QUANTITY`, `REMOVE_FROM_CART`, `MOVE_TO_CART`, and `CLEAR_CART`.
- **Cart stores ids and quantities only.** Prices come from the data each time, so totals can never be out of date.
- **Filters and sorting are derived.** The page keeps the filter values in state and computes the visible list from them, rather than storing a second list.
- **Validation** is one function that returns an errors object. An empty object means the form is valid.

## Notes

- All services and prices are illustrative sample data, not real offers.
- The card image areas are placeholders; no photos are used.
- The app is a single page. The cart, favorites, and booking form are drawers and modals driven by shared state.