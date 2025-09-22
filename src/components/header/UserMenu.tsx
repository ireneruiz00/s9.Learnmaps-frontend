import { useState, useEffect, useRef } from "react"
import chevronClose from "../../assets/chevron-down.svg"
import { useAuth } from "../../auth/AuthProvider"
import AuthButton from "../../auth/AuthButton"

function UserMenu() {
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const toggleDropdown = () => setDropdownOpen(!dropdownOpen)
  const { user } = useAuth()
  const dropdownRef = useRef<HTMLDivElement>(null); // ref para el contenedor


  const userInitial = user?.displayName?.[0]?.toUpperCase() || "U"

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div ref={dropdownRef} className="relative flex items-center gap-2">
      <span className="text-[#034C53] sm:text-lg sm:mr-2 text-sm mr-0">Hi, {user?.displayName || "Guest"}</span>
      <button
        onClick={toggleDropdown}
        className="flex items-center gap-1 focus:outline-none cursor-pointer"
      >
        <span className="w-10 h-10 rounded-full border border-[#034C53] flex items-center justify-center bg-[#034C53] text-white font-bold">
          {user?.photoURL ? (
            <img
              src={user.photoURL}
              alt="user avatar"
              className="w-full h-full rounded-full object-cover"
            />
          ) : (
            userInitial
          )}
        </span>
        <img src={chevronClose} alt="dropdown" className={`w-4 h-4 ${dropdownOpen ? "rotate-180" : ""}`} />
      </button>
      

      {/* Dropdown */}
      {dropdownOpen && (
        <div className="absolute right-0 top-12 w-40 bg-white border border-[#034C53] rounded shadow-md flex flex-col">
          <button className="px-4 py-2 text-[#034C53] hover:bg-[#034C53]/10 border-b border-[#034C53]/10">
            Profile
          </button>
          <button className="px-4 py-2 text-[#034C53] hover:bg-[#034C53]/10 border-b border-[#034C53]/10">
            Calendar
          </button>
          <button className="px-4 py-2 text-left">
            <AuthButton/>
          </button>

        </div>
      )}
    </div>
  )
}

export default UserMenu