"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, Clock, Tag, Heart, ShoppingBag } from "lucide-react";
import { useCatalog } from "@/context/ServicesContext";
import { useShop } from "@/context/ShopContext";
import { useUI } from "@/components/AppShell";
import ServiceImage from "@/components/ServiceImage";
import ServiceCard from "@/components/ServiceCard";

export default function ServiceDetails() {
  const { id } = useParams();
  const { services, categories } = useCatalog();
  const { state, dispatch } = useShop();
  const { openBooking } = useUI();

  const service = services.find((s) => String(s.id) === String(id));

  if (!service) {
    return (
      <main className="container">
        <div className="empty">
          <p>We could not find that service.</p>
          <Link className="hero-cta" href="/#catalog">
            Back to all services
          </Link>
        </div>
      </main>
    );
  }

  const category = categories.find((c) => c.id === service.categoryId);
  const isFavorite = state.favorites.includes(service.id);
  const inCart = state.cart.find((item) => item.id === service.id);
  const related = services
    .filter((s) => s.categoryId === service.categoryId && s.id !== service.id)
    .slice(0, 3);

  function bookNow() {
    if (!inCart) dispatch({ type: "ADD_TO_CART", id: service.id });
    openBooking();
  }

  return (
    <main className="container">
      <Link href="/#catalog" className="back-link">
        <ArrowLeft size={18} aria-hidden="true" />
        Back to services
      </Link>

      <section className="detail">
        <div className="detail-image">
          <ServiceImage service={service} size={64} />
          {service.isNew && <em className="badge">New</em>}
        </div>

        <div className="detail-info">
          <span className="card-category">{category?.name}</span>
          <h1>{service.name}</h1>
          <p className="detail-price">
            {service.price} {service.currency}
          </p>
          <p className="detail-desc">{service.description}</p>

          <ul className="detail-facts">
            <li>
              <Clock size={18} aria-hidden="true" />
              {service.duration} {service.durationUnit}
            </li>
            <li>
              <Tag size={18} aria-hidden="true" />
              {category?.name}
            </li>
          </ul>

          <div className="detail-actions">
            <button className="btn-primary" onClick={bookNow}>
              BOOK NOW
            </button>
            <button
              onClick={() => dispatch({ type: "ADD_TO_CART", id: service.id })}
            >
              <ShoppingBag size={18} aria-hidden="true" />
              Add to booking{inCart ? ` (${inCart.quantity})` : ""}
            </button>
            <button
              onClick={() =>
                dispatch({ type: "TOGGLE_FAVORITE", id: service.id })
              }
            >
              <Heart size={18} aria-hidden="true" />
              {isFavorite ? "Saved" : "Save"}
            </button>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="related">
          <h2>More in {category?.name}</h2>
          <div className="grid">
            {related.map((s) => (
              <ServiceCard key={s.id} service={s} categoryName={category?.name} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}