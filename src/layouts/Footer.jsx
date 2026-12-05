import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="lg:mt-20 mt-8 border-t border-line">
      <div className="container-page flex flex-col gap-6 py-10  sm:items-start sm:justify-between">
        <nav className="flex gap-8 text-sm w-full" aria-label="Footer ">
          <ul className="space-y-2 flex flex-row gap-4 items-center justify-center w-full">
            <li className="!m-0">
              <Link className="text-muted hover:text-ink " to="/products">
                All products
              </Link>
            </li>
            <li className="!m-0">
              <Link className="text-muted hover:text-ink" to="/wishlist">
                Wishlist
              </Link>
            </li>
            <li>
              <Link className="text-muted hover:text-ink" to="/cart">
                Cart
              </Link>
            </li>
          </ul>
        </nav>
        <p className="w-full border-t border-line py-4 text-center text-xs text-muted">
          &copy; {new Date().getFullYear()} BuyZone. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
