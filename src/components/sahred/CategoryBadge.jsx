import { Link } from "react-router-dom";

function CategoryBadge({ category }) {
  return (
    <Link 
        className="shrink-0 rounded-full border border-line bg-surface px-4 py-2 text-sm font-medium transition hover:border-ink"
        to={`/products?category=${category?.slug}`}
    >
      <span>{category?.name}</span>
    </Link>
  );
}

export default CategoryBadge;