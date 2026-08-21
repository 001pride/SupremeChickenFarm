import { useState } from "react";
import { NavLink, Outlet, Link } from "react-router-dom";
import { Menu, X, Phone } from "lucide-react";

import BrandMark from "../components/BrandMark";
import logoBadge from "../assets/logo-badge.jpg";

const links = [
  ["/", "Home"],
  ["/about", "About"],
  ["/order", "Order / Quote"],
];

export default function ClientLayout() {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white text-[#17201a] flex flex-col">
      <header className="sticky top-0 z-20 bg-white/95 backdrop-blur border-b">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link to="/">
            <BrandMark />
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {links.map(([to, label]) => (
              <NavLink
                key={to}
                to={to}
                end={to === "/"}
                className={({ isActive }) =>
                  `px-3 py-2 rounded-lg text-sm font-medium ${
                    isActive
                      ? "bg-[#14532d]/10 text-[#14532d]"
                      : "text-gray-600 hover:text-[#14532d]"
                  }`
                }
              >
                {label}
              </NavLink>
            ))}

            <Link
              to="/order"
              className="ml-2 inline-flex items-center gap-1.5 bg-[#14532d] text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-[#0f4023]"
            >
              <Phone size={15} /> Order Now
            </Link>
          </nav>

          <button
            className="md:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label="Menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {open && (
          <div className="md:hidden border-t bg-white px-4 pb-4 flex flex-col gap-1">
            {links.map(([to, label]) => (
              <NavLink
                key={to}
                to={to}
                end={to === "/"}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `px-3 py-2 rounded-lg text-sm font-medium ${
                    isActive ? "bg-[#14532d]/10 text-[#14532d]" : "text-gray-600"
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
          </div>
        )}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="bg-[#0f1a13] text-white mt-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 grid sm:grid-cols-3 gap-8">
          <div className="flex flex-col items-start gap-3">
            <img
              src={logoBadge}
              alt="Supreme Chicken Farm"
              className="w-20 h-20 rounded-full object-cover"
            />
            <p className="text-sm text-white/60">
              Hygienic, technically advanced poultry farming from our farm
              to your table.
            </p>
          </div>

          <div>
            <b className="text-sm uppercase tracking-wide text-white/50">
              Contact
            </b>
            <ul className="mt-3 space-y-1.5 text-sm text-white/80">
              <li>+237 676349948</li>
              <li>Yaoundé, Cameroon</li>
            </ul>
          </div>

          <div>
            <b className="text-sm uppercase tracking-wide text-white/50">
              Quick Links
            </b>
            <ul className="mt-3 space-y-1.5 text-sm text-white/80">
              <li>
                <Link to="/about" className="hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/order" className="hover:text-white">
                  Place an Order
                </Link>
              </li>
              <li>
                <Link to="/manager/login" className="text-white/50 hover:text-white">
                  Staff access
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 py-4 text-center text-xs text-white/40">
          © {new Date().getFullYear()} Supreme Chicken Farm
        </div>
      </footer>
    </div>
  );
}
