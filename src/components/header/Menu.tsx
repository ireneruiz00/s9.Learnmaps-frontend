import React, { useEffect, useRef, useState } from "react";
import { NavLink } from "react-router-dom";
import NavbarLinks from "./NavbarLinks";
import hamburger from "../../assets/hamburger-icon.svg";
import logoIcon from "../../assets/logo.svg"; // <-- use your logo svg/png instead
import { CreateLearnmapButton } from "../Learnmap/CreateLearnmapButton";
import AuthButton from "../../auth/AuthButton";

type MenuProps = {
  menuOpen: boolean;
  setMenuOpen: React.Dispatch<React.SetStateAction<boolean>>;
};

export default function Menu({ menuOpen, setMenuOpen }: MenuProps) {
  const [hoverOpen, setHoverOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const expanded = menuOpen || hoverOpen;

  // keyboard: Esc closes persistent menu
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && menuOpen) setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen, setMenuOpen]);

  // click outside to close only when persistently open
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (!menuOpen) return;
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [menuOpen, setMenuOpen]);

  return (
    <>
      {/* Header-left: only the hamburger button now */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => setMenuOpen((s) => !s)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          className="text-[#034C53]"
        >
        </button>
      </div>

      {/* Sidebar */}
      <div
        ref={containerRef}
        onMouseEnter={() => !menuOpen && setHoverOpen(true)}
        onMouseLeave={() => !menuOpen && setHoverOpen(false)}
        className={`fixed top-14 left-0 h-[calc(100%-56px)] z-50 flex flex-col justify-between transition-all duration-200
          ${expanded ? "w-64 p-4" : "w-14 p-2"}
          bg-white shadow-md border-r
        `}
      >
        <div className="flex flex-col gap-2 pt-4">
          <CreateLearnmapButton collapsed={!expanded} />
          <NavbarLinks collapsed={!expanded} />
        </div>

        {/* Bottom: logout */}
        <div className="flex items-center justify-center pb-4">
          <AuthButton collapsed={!expanded} />
        </div>
      </div>

      {/* Overlay (optional, only if persistent open on small screens) */}
      {menuOpen && (
        <div
          onClick={() => setMenuOpen(false)}
          className="fixed inset-0 bg-black/30 z-40 md:hidden"
          aria-hidden
        />
      )}
    </>
  );
}