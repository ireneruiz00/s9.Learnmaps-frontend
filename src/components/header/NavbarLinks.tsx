import { NavLink } from "react-router-dom"
import { CreateLearnmapButton } from "../Learnmap/CreateLearnmapButton"
import AuthButton from "../../auth/AuthButton"

function NavbarLinks() {
  const links = [
      { to: "/your-learnmaps", label: "Your Learnmaps" },
      { to: "/explorer", label: "Explore" },
      { to: "/saved", label: "Favourites" },
    ]
  return (

    <nav className="flex flex-col gap-4">
      {links.map((link) => (
        <NavLink
          key={link.to}
          to={link.to}
          className={({ isActive }) =>
            `text-[#034C53] ${isActive ? "font-bold" : ""}`
          }
        >
          {link.label}
        </NavLink>
      ))}
      <CreateLearnmapButton /> {/* botón para crear Learnmap */}
      <AuthButton/>
    </nav>
  )
}

export default NavbarLinks


//className={({ isActive }) =>
          // `bg-[#02475E] py-2 px-6 rounded-xs border-b-2 ${
          //   isActive ? "border-yellow-200" : "border-transparent"
          // }`
