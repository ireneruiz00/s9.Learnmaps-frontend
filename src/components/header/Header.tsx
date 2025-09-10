import { useState } from "react"
import Menu from "./Menu"
import UserMenu from "./UserMenu"

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="flex items-center justify-between bg-[#EF8772] px-4 py-2">
      {/* Left: logo + menú hamburguesa */}
      <Menu menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

      {/* Right: menú usuario */}
      <UserMenu/>
    </header>
  )
}

export default Header