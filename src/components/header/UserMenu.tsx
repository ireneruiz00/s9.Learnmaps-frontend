import { useState } from "react"
import chevronClose from "../../assets/chevron-down.svg"
import { useAuth } from "../../auth/AuthProvider"
import AuthButton from "../../auth/AuthButton"

function UserMenu() {
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const toggleDropdown = () => setDropdownOpen(!dropdownOpen)
  const { user } = useAuth()

  const userInitial = user?.displayName?.[0]?.toUpperCase() || "U"

  return (
    <div className="relative flex items-center gap-2">
      <span className="text-[#034C53]">Hi, {user?.displayName || "Guest"}</span>
      <button
        onClick={toggleDropdown}
        className="w-10 h-10 rounded-full border border-[#034C53] flex items-center justify-center bg-[#EB9B8F] text-[#034C53] font-bold"
      >
        {user?.photoURL ? (
          <img
            src={user.photoURL}
            alt="user avatar"
            className="w-full h-full rounded-full object-cover"
          />
        ) : (
          userInitial
        )}
      </button>
      <img src={chevronClose} alt="dropdown" className={`w-4 h-4 ${dropdownOpen ? "rotate-180" : ""}`} />

      {/* Dropdown */}
      {dropdownOpen && (
        <div className="absolute right-0 top-12 w-40 bg-white border border-[#EB9B8F] rounded shadow-md flex flex-col">
          <button className="px-4 py-2 text-left hover:bg-[#EB9B8F]/20">
            Profile
          </button>
          <button className="px-4 py-2 text-left hover:bg-[#EB9B8F]/20">
            Calendar
          </button>
          <button className="px-4 py-2 text-left hover:bg-[#EB9B8F]/20">
            <AuthButton/>
          </button>

        </div>
      )}
    </div>
  )
}

export default UserMenu