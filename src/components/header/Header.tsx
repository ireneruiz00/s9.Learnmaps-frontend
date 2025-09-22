import { useState } from "react";
import Menu from "./Menu";
import UserMenu from "./UserMenu";
import { NavLink } from "react-router-dom";
import logoIcon from "../../assets/logo.svg"; // <-- use your logo svg/png instead

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="flex items-center justify-between bg-white shadow-md border-r px-4 py-2 h-14">
        <div className="flex items-center gap-4">
          <NavLink
            to="/home"
            className="flex items-center justify-center text-[#034C53] font-bold text-xl"
          >
            <img src={logoIcon} alt="LM" className="h-8 w-auto" />
          </NavLink>
          <Menu menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
        </div>
      <UserMenu />
    </header>
  );
}

export default Header;