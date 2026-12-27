import Link from "next/link";
import { Heart, ShoppingBag } from "lucide-react";
import { BRAND } from "@/lib/brand";

export default function SiteHeader({
  favoritesCount,
  cartCount,
  onOpenFavorites,
  onOpenCart,
}) {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link className="brand" href="/">
          <span className="brand-mark" aria-hidden="true">
            {BRAND.charAt(0)}
          </span>
          <span className="brand-name">{BRAND}</span>
        </Link>

        <nav className="nav-links">
          <Link href="/#catalog">Services</Link>
        </nav>

        <div className="nav-actions">
          <button
            onClick={onOpenFavorites}
            aria-label={`Favorites, ${favoritesCount} saved`}
          >
            <Heart size={18} aria-hidden="true" />
            <span className="nav-label">Favorites</span>
            <span className="nav-count">{favoritesCount}</span>
          </button>
          <button
            onClick={onOpenCart}
            aria-label={`Booking cart, ${cartCount} services`}
          >
            <ShoppingBag size={18} aria-hidden="true" />
            <span className="nav-label">Booking cart</span>
            <span className="nav-count">{cartCount}</span>
          </button>
        </div>
      </div>
    </header>
  );
}