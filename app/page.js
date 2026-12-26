"use client";
import { useState } from "react";
import { Search } from "lucide-react";
import useServices from "@/hooks/useServices";
import ServiceCard from "@/components/ServiceCard";
import CategoryTabs from "@/components/CategoryTabs";
import CartDrawer from "@/components/CartDrawer";
import FavoritesDrawer from "@/components/FavoritesDrawer";
import BookingForm from "@/components/BookingForm";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { useShop } from "@/context/ShopContext";

export default function Home() {
  const { services, categories, loading, error } = useServices();
  const { state } = useShop();

  const [selectedCategory, setSelectedCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sortBy, setSortBy] = useState("featured");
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

  const query = search.trim().toLowerCase();

  const counts = services.reduce((acc, s) => {
    acc[s.categoryId] = (acc[s.categoryId] || 0) + 1;
    return acc;
  }, {});

  const visibleServices = services.filter((s) => {
    const matchesCategory =
      selectedCategory === "all" || s.categoryId === selectedCategory;
    const matchesSearch =
      s.name.toLowerCase().includes(query) ||
      s.description.toLowerCase().includes(query);
    const matchesPrice =
      (minPrice === "" || s.price >= Number(minPrice)) &&
      (maxPrice === "" || s.price <= Number(maxPrice));
    return matchesCategory && matchesSearch && matchesPrice;
  });

  const sortedServices = [...visibleServices].sort((a, b) => {
    if (sortBy === "price-asc") return a.price - b.price;
    if (sortBy === "price-desc") return b.price - a.price;
    if (sortBy === "featured") return Number(b.featured) - Number(a.featured);
    if (sortBy === "newest") return b.createdAt.localeCompare(a.createdAt);
    return 0;
  });

  function clearFilters() {
    setSelectedCategory("all");
    setSearch("");
    setMinPrice("");
    setMaxPrice("");
  }

  return (
    <div id="top">
      <SiteHeader
        favoritesCount={state.favorites.length}
        cartCount={state.cart.length}
        onOpenFavorites={() => setFavoritesOpen(true)}
        onOpenCart={() => setCartOpen(true)}
      />

      <main className="container">
        <section className="hero">
          <p className="eyebrow">Beauty &amp; Wellness</p>
          <h1>Self-care, booked in minutes</h1>
          <p className="subtitle">
            Browse treatments, save your favorites, and send a booking request.
          </p>
        </section>

        <section id="catalog" className="catalog-layout">
          <aside className="sidebar">
            <h2>Categories</h2>
            <CategoryTabs
              categories={categories}
              selected={selectedCategory}
              onSelect={setSelectedCategory}
              counts={counts}
              total={services.length}
            />
          </aside>

          <div className="catalog-main">
            <div className="filters">
              <div className="search-field">
                <Search size={18} aria-hidden="true" />
                <input
                  type="text"
                  placeholder="Search services"
                  aria-label="Search services"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
              <input
                type="number"
                min="0"
                placeholder="Min price"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value.replace("-", ""))}
              />
              <input
                type="number"
                min="0"
                placeholder="Max price"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value.replace("-", ""))}
              />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price (Low to High)</option>
                <option value="price-desc">Price (High to Low)</option>
                <option value="newest">Newest</option>
              </select>
            </div>

            {minPrice !== "" &&
              maxPrice !== "" &&
              Number(minPrice) > Number(maxPrice) && (
                <p className="field-error">
                  Min price is higher than max price.
                </p>
              )}

            <p className="count">{visibleServices.length} services</p>

            {sortedServices.length === 0 ? (
              <div className="empty">
                <p>No services match your filters.</p>
                <button onClick={clearFilters}>Clear filters</button>
              </div>
            ) : (
              <div className="grid">
                {sortedServices.map((s) => {
                  const category = categories.find(
                    (c) => c.id === s.categoryId
                  );
                  return (
                    <ServiceCard
                      key={s.id}
                      service={s}
                      categoryName={category?.name}
                    />
                  );
                })}
              </div>
            )}
          </div>
        </section>
      </main>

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
  );
}