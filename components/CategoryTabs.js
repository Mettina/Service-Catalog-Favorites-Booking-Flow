export default function CategoryTabs({
  categories,
  selected,
  onSelect,
  counts,
  total,
}) {
  return (
    <div className="tabs">
      <button
        className={selected === "all" ? "tab active" : "tab"}
        onClick={() => onSelect("all")}
      >
        <span>All Services</span>
        <span className="tab-count">{total}</span>
      </button>
      {categories.map((c) => (
        <button
          key={c.id}
          className={selected === c.id ? "tab active" : "tab"}
          onClick={() => onSelect(c.id)}
        >
          <span>{c.name}</span>
          <span className="tab-count">{counts[c.id] ?? 0}</span>
        </button>
      ))}
    </div>
  );
}