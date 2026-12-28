import { NavLink } from "react-router";
import LogoutButton from "./LogoutButton.jsx";

const links = [
  { to: "/ingest", label: "Ingest" },
  { to: "/search", label: "Search" },
  { to: "/chat", label: "Chat" },
  { to: "/research", label: "Research" },
];

export default function Navbar() {
  return (
    <header className="bg-brand text-white">
      <nav className="mx-auto flex max-w-4xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3">
        <span className="mr-auto text-lg font-semibold">RAG Chat</span>
        {links.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `border-b-2 py-1 ${isActive ? "border-white font-semibold" : "border-transparent hover:border-white/60"}`
            }
          >
            {label}
          </NavLink>
        ))}
        <LogoutButton />
      </nav>
    </header>
  );
}
