"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight, Play, Search, Sparkles, X } from "lucide-react";
import { useCatalog } from "@/context/ServicesContext";
import ServiceCard from "@/components/ServiceCard";
import CategoryTabs from "@/components/CategoryTabs";

export default function Home() {
  const { services, categories } = useCatalog();
  const tourDialogRef = useRef(null);

  const [selectedCategory, setSelectedCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sortBy, setSortBy] = useState("featured");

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
    <main className="container">
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">
            <Sparkles size={16} aria-hidden="true" />
            Beauty &amp; Wellness
          </p>
          <h1>
            Self-care, booked in <em>minutes</em>
          </h1>
          <p className="subtitle">
            Browse treatments, save your favorites, and send a booking request.
          </p>
          <div className="hero-actions">
            <a className="hero-cta" href="#catalog">
              Explore Services
              <ArrowRight size={17} aria-hidden="true" />
            </a>
            <button
              className="hero-tour"
              type="button"
              onClick={() => tourDialogRef.current?.showModal()}
            >
              <span className="hero-tour-icon">
                <Play size={12} fill="currentColor" aria-hidden="true" />
              </span>
              Watch Tour
            </button>
          </div>
        </div>
        <div className="hero-visual">
          <Image
            src="/images/hero-cosmetics.jpg"
            alt="Woman holding a skincare serum after a treatment"
            fill
            sizes="(max-width: 800px) 100vw, 45vw"
            preload
            fetchPriority="high"
            className="hero-photo"
          />
        </div>
      </section>
      <dialog className="tour-dialog" aria-labelledby="tour-title" ref={tourDialogRef}>
        <button
          className="tour-dialog-close-icon"
          type="button"
          aria-label="Close tour"
          onClick={() => tourDialogRef.current?.close()}
        >
          <X size={18} aria-hidden="true" />
        </button>
        <p className="eyebrow">A quick tour</p>
        <h2 id="tour-title">Your booking, in three simple steps</h2>
        <ol>
          <li>
            <strong>Find a service</strong>
            <span>Browse categories or filter by name and price.</span>
          </li>
          <li>
            <strong>Save or add it</strong>
            <span>Keep favorites or add treatments to your booking cart.</span>
          </li>
          <li>
            <strong>Send your request</strong>
            <span>Review your choices and submit a booking request.</span>
          </li>
        </ol>
        <button
          className="tour-dialog-close"
          type="button"
          onClick={() => tourDialogRef.current?.close()}
        >
          Got it
        </button>
      </dialog>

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
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="featured">Featured</option>
              <option value="price-asc">Price (Low to High)</option>
              <option value="price-desc">Price (High to Low)</option>
              <option value="newest">Newest</option>
            </select>
          </div>

          {minPrice !== "" &&
            maxPrice !== "" &&
            Number(minPrice) > Number(maxPrice) && (
              <p className="field-error">Min price is higher than max price.</p>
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
                const category = categories.find((c) => c.id === s.categoryId);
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
  );
}