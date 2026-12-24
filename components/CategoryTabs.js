export default function CategoryTabs({ categories, selected, onSelect }) {
  return (
    <div className="tabs">
      <button
        className={selected === "all" ? "tab active" : "tab"}
        onClick={() => onSelect("all")}
      >
        All Services
      </button>
      {categories.map((c) => (
        <button
          key={c.id}
          className={selected === c.id ? "tab active" : "tab"}
          onClick={() => onSelect(c.id)}
        >
          {c.name}
        </button>
      ))}
    </div>
  );
}