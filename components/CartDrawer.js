"use client";
import { useShop } from "@/context/ShopContext";

export default function CartDrawer({ services, open, onClose, onBook }) {
  const { state, dispatch } = useShop();

  const lines = state.cart
    .map((item) => ({
      ...item,
      service: services.find((s) => s.id === item.id),
    }))
    .filter((line) => line.service);

  const total = lines.reduce(
    (sum, line) => sum + line.service.price * line.quantity,
    0
  );

  if (!open) return null;

  return (
    <div className="overlay" onClick={onClose}>
      <aside className="drawer" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-head">
          <h2>Your booking</h2>
          <button onClick={onClose}>Close</button>
        </div>

        {lines.length === 0 ? (
          <p>No services selected yet.</p>
        ) : (
          <ul className="drawer-list">
            {lines.map((line) => (
              <li key={line.id}>
                <div>
                  <strong>{line.service.name}</strong>
                  <p>
                    {line.service.price} {line.service.currency} each
                  </p>
                </div>
                <div className="qty">
                  <button
                    onClick={() =>
                      dispatch({ type: "CHANGE_QUANTITY", id: line.id, delta: -1 })
                    }
                  >
                    -
                  </button>
                  <span>{line.quantity}</span>
                  <button
                    onClick={() =>
                      dispatch({ type: "CHANGE_QUANTITY", id: line.id, delta: 1 })
                    }
                  >
                    +
                  </button>
                </div>
                <p>{line.service.price * line.quantity} ETB</p>
                <button
                  onClick={() => dispatch({ type: "REMOVE_FROM_CART", id: line.id })}
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        )}
           <p className="drawer-total">Total: {total} ETB</p>
        <button className="btn-primary" onClick={onBook}>
          Book now
        </button>
      </aside>
    </div>
  );
}