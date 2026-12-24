"use client";
import { useShop } from "@/context/ShopContext";

export default function ServiceCard({ service, categoryName }) {
  const { state, dispatch } = useShop();
  const isFavorite = state.favorites.includes(service.id);

  return (
    <div className="card">
      <div className="card-image" aria-hidden="true">
        <span>{service.name.charAt(0)}</span>
        {service.isNew && <em className="badge">New</em>}
      </div>
      <div className="card-body">
        <span className="card-category">{categoryName}</span>
        <h3>{service.name}</h3>
        <p className="card-desc">{service.description}</p>
        <p className="card-meta">
          {service.duration} {service.durationUnit}
        </p>
        <p className="card-price">
          {service.price} {service.currency}
        </p>
        <div className="card-actions">
          <button
            onClick={() =>
              dispatch({ type: "TOGGLE_FAVORITE", id: service.id })
            }
          >
            {isFavorite ? "♥ Saved" : "♡ Save"}
          </button>
          <button
            onClick={() => dispatch({ type: "ADD_TO_CART", id: service.id })}
          >
            Add to booking
          </button>
        </div>
      </div>
    </div>
  );
}