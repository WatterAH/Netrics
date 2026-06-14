import { LayoutDashboard } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "../utils/cn";

const links = [
  { to: "/", label: "Inicio" },
  { to: "/cidr", label: "CIDR" },
  { to: "/vlsm", label: "VLSM" },
];

export default function Navbar() {
  const { pathname } = useLocation();

  return (
    <header
      className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur-sm"
      style={{ borderColor: "hsl(240 5.9% 90%)" }}
    >
      <div className="max-w-5xl mx-auto px-6 h-14 flex items-center gap-6">
        <Link
          to="/"
          className="flex items-center gap-2 font-semibold text-sm text-zinc-950"
        >
          <LayoutDashboard size={20} strokeWidth={2.25} />
          Netrics
        </Link>

        <div className="h-4 w-px bg-zinc-200" />

        <nav className="flex items-center gap-1">
          {links.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              className={cn(
                "px-3 py-1.5 rounded-md text-sm transition-colors duration-300",
                pathname === to
                  ? "bg-zinc-100 text-zinc-900 font-medium"
                  : "text-zinc-600 hover:text-zinc-900 hover:bg-zinc-50",
              )}
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
