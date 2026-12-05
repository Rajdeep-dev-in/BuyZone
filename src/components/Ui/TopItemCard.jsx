import { Link } from "react-router-dom";

function TopItemCard({ img, title = "hello" , id }) {
  return (
    <>
      <Link
        to={`/products/${id}`}
        className="group relative aspect-square overflow-hidden rounded-2xl border border-line bg-surface"
      >
        <img
          src={img}
          alt={title}
          className="size-full object-contain p-4 transition group-hover:scale-105"
        />
        <span className="absolute bottom-2 left-2 right-2 truncate rounded-lg bg-surface/95 px-2.5 py-1.5 text-xs font-semibold">
          {title}
        </span>
      </Link>
    </>
  );
}

export default TopItemCard;
