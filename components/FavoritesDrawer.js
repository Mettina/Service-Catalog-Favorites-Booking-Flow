"use client";
import { useShop } from "@/context/ShopContext";

export default function FavoritesDrawer({ services, open, onClose, onBook }) {
  const { state, dispatch } = useShop();

  const saved = state.favorites
    .map((id) => services.find((s) => s.id === id))
    .filter(Boolean);

  const cartLines = state.cart
    .map((item) => {
      const service = services.find((s) => s.id === item.id);
      return service ? { service, quantity: item.quantity } : null;
    })
    .filter(Boolean);
  const cartCount = cartLines.reduce((sum, l) => sum + l.quantity, 0);
  const cartTotal = cartLines.reduce(
    (sum, l) => sum + l.service.price * l.quantity,
    0
  );

  if (!open) return null;

  return (
    <div className="overlay" onClick={onClose}>
      <aside className="drawer" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-head">
          <h2>Your favorites</h2>
          <button onClick={onClose}>Close</button>
        </div>

        {saved.length === 0 ? (
          <p>No favorites yet. Tap the heart on a service to save it.</p>
        ) : (
          <ul className="drawer-list">
            {saved.map((service) => (
              <li key={service.id}>
                <strong>{service.name}</strong>
                <p>
                  {service.price} {service.currency} · {service.duration}{" "}
                  {service.durationUnit}
                </p>
                <div className="drawer-actions">
                  <button
                    onClick={() =>
                      dispatch({ type: "MOVE_TO_CART", id: service.id })
                    }
                  >
                    Move to booking
                  </button>
                  <button
                    onClick={() =>
                      dispatch({ type: "TOGGLE_FAVORITE", id: service.id })
                    }
                  >
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}

        {cartLines.length > 0 && (
          <div className="drawer-footer">
            <p>
              Booking cart: {cartCount} {cartCount === 1 ? "service" : "services"} ·{" "}
              <strong>{cartTotal} ETB</strong>
            </p>
            <button className="btn-primary" onClick={onBook}>
              CONTINUE TO BOOKING
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}