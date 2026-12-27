"use client";
import { useState } from "react";
import { Search } from "lucide-react";
import { useCatalog } from "@/context/ServicesContext";
import ServiceCard from "@/components/ServiceCard";
import CategoryTabs from "@/components/CategoryTabs";

export default function Home() {
  const { services, categories } = useCatalog();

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