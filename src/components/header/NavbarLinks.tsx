import React from "react";
import { NavLink } from "react-router-dom";

type NavbarLinksProps = {
  collapsed?: boolean;
};

const links: { to: string; label: string; icon: React.ReactNode }[] = [
  {
    to: "/your-learnmaps",
    label: "Your Learnmaps",
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="#034C53" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 11.5L12 4l9 7.5" />
        <path d="M5 21h14v-7H5v7z" />
      </svg>
    ),
  },
  {
    to: "/explorer",
    label: "Explore",
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="#034C53" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M16 8l-4 2-2 4 4-2 2-4z" />
      </svg>
    ),
  },
  {
    to: "/saved",
    label: "Favourites",
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="#034C53" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.8 7.2a4.6 4.6 0 00-6.5 0L12 9.5l-2.3-2.3a4.6 4.6 0 10-6.5 6.5L12 21l9.3-7.3a4.6 4.6 0 00-.5-6.5z" />
      </svg>
    ),
  },
];

export default function NavbarLinks({ collapsed = false }: NavbarLinksProps) {
  return (
    <nav className={`flex flex-col ${collapsed ? "items-center gap-6" : "gap-4 w-full"}`}>
      {links.map((link) => (
        <NavLink
          key={link.to}
          to={link.to}
          title={link.label}
          className={({ isActive }) =>
            `flex items-center gap-3 px-2 py-2 rounded w-full
            ${isActive ? "font-bold text-[#034C53]" : "text-[#034C53] hover:bg-[#034C53]/10"}
            ${collapsed ? "justify-center" : ""}`
          }
        >
          <span className="flex-shrink-0">{link.icon}</span>
          {!collapsed && <span>{link.label}</span>}
        </NavLink>
      ))}
    </nav>
  );
}