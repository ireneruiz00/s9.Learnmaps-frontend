import NavbarLinks from "./NavbarLinks"
import hamburger from "../../assets/hamburger-icon.svg"
import closeIcon from "../../assets/close-icon.svg"
import { NavLink } from "react-router-dom"

type MenuProps = {
  menuOpen: boolean
  setMenuOpen: React.Dispatch<React.SetStateAction<boolean>>
}

function Menu({ menuOpen, setMenuOpen }: MenuProps) {
  const toggleMenu = () => setMenuOpen(!menuOpen)

  return (
    <>
      <div className="flex items-center gap-4">
        <button onClick={toggleMenu} className="text-[#034C53]">
          <img src= { menuOpen ? closeIcon : hamburger} alt="icon-hamburger" className="w-6 h-6"/>
        </button>
        <NavLink to="/home" className="text-[#034C53] font-bold text-xl">
          LM
        </NavLink>
      </div>

      {/* Side menu */}
      {menuOpen && (
        <div className="fixed top-0 left-0 h-full w-64 bg-[#F6A89E] border-r border-[#034C53] p-4 z-50">
          <div className="flex items-center justify-between mb-6">
            <NavLink to="/home" className="text-[#034C53] font-bold text-xl">
              LM
            </NavLink>
            <button onClick={toggleMenu} className="text-[#034C53]">
              <img src={closeIcon} alt="close" className="w-6 h-6" />
            </button>
          </div>
          <NavbarLinks />
        </div>
      )}
    </>
  )
}

export default Menu