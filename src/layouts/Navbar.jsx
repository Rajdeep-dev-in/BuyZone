import { Link, NavLink } from "react-router-dom";
import { Package, Heart, ShoppingCart, X, Menu } from "lucide-react";
import BaseButton from "../components/sahred/BaseButton";
import { useEffect, useState } from "react";
import ToggleThemeButton from "../components/Ui/ToggleThemeButton";
import { useCartStore } from "../store/useCartStore";
import { useWishListStore } from "../store/useWishlistStore";
import { useUserStore } from "../store/useUserStore";

const links = [
  { to: "/", label: "Home", end: true },
  { to: "/products", label: "Shop" },
  { to: "/wishlist", label: "Wishlist" },
];

function Badge({ count }) {
  if (count <= 0) return null;
  return (
    <span className="absolute -right-0.5 -top-0.5 grid min-w-5 place-items-center rounded-full bg-accent px-1 text-[11px] font-bold leading-5 text-accent-ink">
      {count > 99 ? "99+" : count}
    </span>
  );
}

function Navbar() {
  const store = useCartStore();

  console.log(store);
  const items = useCartStore((state) => state.items);
  // const {items} = useCartStore()
  const { wishLists } = useWishListStore();
  const { user } = useUserStore();
  const [isOpen, setIsOpen] = useState(false);
  const [count, setCount] = useState(items.length || 0);
  const [wishlistCount, setWishlistCount] = useState(wishLists.length || 0);
  useEffect(() => {
    setCount(items.length);
  }, [items]);

  useEffect(() => {
    setWishlistCount(wishLists.length);
  }, [wishLists]);

  const linkClass = ({ isActive }) =>
    `rounded-lg px-3 py-2 text-sm font-semibold transition hover:bg-sunken ${isActive ? "text-ink underline decoration-accent decoration-2 underline-offset-8" : "text-muted"}`;

  function toggleMenu() {
    setIsOpen(!isOpen);
  }

  useEffect(() => {
    if (isOpen) {
      document.body.classList.add("menuOpen");
    }else{
      document.body.classList.remove("menuOpen");
    }

    return () => {
      document.body.classList.remove("menuOpen");
    }
  }, [isOpen])


  return (
    <header className=" relative">
      <div className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur">
        <div className="container-page flex h-16 items-center gap-3">
          <Link
            to="/"
            className="flex items-center gap-2 font-display text-xl font-bold tracking-tight"
          >
            <span className="grid size-8 place-items-center rounded-lg bg-accent text-accent-ink">
              <Package size={18} strokeWidth={2.4} />
            </span>
            BuyZone
          </Link>

          <nav
            className="ml-4 hidden items-center gap-1 md:flex"
            aria-label="Main"
          >
            {links.map((link, index) => (
              <NavLink
                key={index}
                to={link.to}
                end={link?.end}
                className={linkClass}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-1">
            {user != null && (
              <div className="w-10 h-10 rounded-full flex items-center justify-center border">
                <span className=" text-lg font-bold">
                  {user?.full_Name.split("")[0]}
                </span>
              </div>
            )}
            <ToggleThemeButton />
            <Link
              to="/wishlist"
              className="relative hidden size-10 place-items-center rounded-lg hover:bg-sunken sm:grid"
            >
              <Heart size={20} />
              <Badge count={wishlistCount} />
            </Link>
            <Link
              to="/cart"
              className="relative hidden size-10 place-items-center rounded-lg hover:bg-sunken sm:grid"
            >
              <ShoppingCart size={20} />
              <Badge count={count} />
            </Link>
            <BaseButton
              className="grid size-10 place-items-center rounded-lg hover:bg-sunken md:hidden"
              onClick={toggleMenu}
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </BaseButton>
          </div>
        </div>
      </div>

      {/* Mobile Sidebar */}
      <div
        className={`fixed inset-0 z-50 md:hidden ${
          isOpen ? "visible" : "invisible"
        }`}
      >
        {/* Background Overlay */}
        <div
          onClick={toggleMenu}
          className={`absolute inset-0 bg-black/50 transition-opacity duration-300 ${
            isOpen ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Sidebar */}
        <div
          className={`absolute right-0 top-0 h-full w-[85%] max-w-80 
    border-l border-line bg-bg shadow-xl
    transform transition-transform duration-300 ease-in-out
    ${isOpen ? "translate-x-0" : "translate-x-full"}`}
        >
          <div className="space-y-6 p-5">
            {/* Sidebar Header */}
            <div className="flex items-center justify-between">
              <Link
                to="/"
                className="flex items-center gap-2 font-display text-xl font-bold tracking-tight"
              >
                <span className="grid size-8 place-items-center rounded-lg bg-accent text-accent-ink">
                  <Package size={18} strokeWidth={2.4} />
                </span>
              </Link>
              <button
                onClick={toggleMenu}
                className="grid size-10 place-items-center rounded-lg hover:bg-sunken"
              >
                <X size={22} />
              </button>
            </div>

            {/* Navigation Links */}
            <nav className="flex flex-col gap-2" aria-label="Mobile">
              {links.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.end}
                  onClick={() => setIsOpen(false)}
                  className={linkClass}
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>

            {/* Cart and Wishlist */}
            <div className="flex flex-col gap-2 border-t border-line pt-4">
              <Link
                to="/cart"
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-3 rounded-lg px-3 py-3 hover:bg-sunken relative w-fit"
              >
                <ShoppingCart size={20} />
                Shopping Cart
                <Badge count={count} />
              </Link>

              <Link
                to="/wishlist"
                onClick={() => setIsOpen(false)}
                className="relative flex items-center gap-3 rounded-lg px-3 py-3 hover:bg-sunken w-fit"
              >
                <Heart size={20} />
                Wishlist
                <Badge count={wishlistCount} />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* {isOpen && (
        <div className={`absolute top-0 bottom-0 md:w-80 z-50 w-[90%] h-[100dvh]  border-t border-line bg-bg md:hidden transition-all ${isOpen ? 'right-0' : 'right-[100%]'}`}>
          <div className="container-page space-y-3 py-4">
            <BaseButton
              className="grid size-10 place-items-center rounded-lg hover:bg-sunken md:hidden absolute top-4 right-4"
              onClick={toggleMenu}
            >
              <X size={22} />
            </BaseButton>
            <nav className="flex flex-col" aria-label="Mobile">
              {links.map((link, index) => (
                <NavLink
                  key={index}
                  to={link.to}
                  end={link?.end}
                  className={linkClass}
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>
          </div>
        </div>
      )} */}
    </header>
  );
}

export default Navbar;
