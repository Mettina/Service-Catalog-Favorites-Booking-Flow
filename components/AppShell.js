"use client";
import { createContext, useContext, useState } from "react";
import { useShop } from "@/context/ShopContext";
import { useCatalog } from "@/context/ServicesContext";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import CartDrawer from "@/components/CartDrawer";
import FavoritesDrawer from "@/components/FavoritesDrawer";
import BookingForm from "@/components/BookingForm";

const UIContext = createContext(null);

export function useUI() {
  return useContext(UIContext);
}

export default function AppShell({ children }) {
  const { services, loading, error } = useCatalog();
  const { state } = useShop();
  const [cartOpen, setCartOpen] = useState(false);
  const [favoritesOpen, setFavoritesOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);

  if (loading) {
    return (
      <div className="loading" role="status" aria-live="polite">
        <div className="spinner" aria-hidden="true"></div>
        <p>Loading services...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="status">
        <p>{error}</p>
        <button onClick={() => window.location.reload()}>Try again</button>
      </div>
    );
  }

  const ui = { openBooking: () => setBookingOpen(true) };

  return (
    <UIContext.Provider value={ui}>
      <div id="top">
        <SiteHeader
          favoritesCount={state.favorites.length}
          cartCount={state.cart.length}
          onOpenFavorites={() => setFavoritesOpen(true)}
          onOpenCart={() => setCartOpen(true)}
        />

        {children}

        <SiteFooter />

        <CartDrawer
          services={services}
          open={cartOpen}
          onClose={() => setCartOpen(false)}
          onBook={() => {
            setCartOpen(false);
            setBookingOpen(true);
          }}
        />
        <FavoritesDrawer
          services={services}
          open={favoritesOpen}
          onClose={() => setFavoritesOpen(false)}
          onBook={() => {
            setFavoritesOpen(false);
            setBookingOpen(true);
          }}
        />
        <BookingForm
          services={services}
          open={bookingOpen}
          onClose={() => setBookingOpen(false)}
        />
      </div>
    </UIContext.Provider>
  );
}