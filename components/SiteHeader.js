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
        <a className="brand" href="#top">
          <span className="brand-mark" aria-hidden="true">
            {BRAND.charAt(0)}
          </span>
          <span className="brand-name">{BRAND}</span>
        </a>

        <nav className="nav-links">
          <a href="#catalog">Services</a>
        </nav>

        <div className="nav-actions">
          <button onClick={onOpenFavorites}>Favorites ({favoritesCount})</button>
          <button onClick={onOpenCart}>Booking cart ({cartCount})</button>
        </div>
      </div>
    </header>
  );
}