import { signOut } from "firebase/auth"
import { auth } from "../firebase"
import { useNavigate } from "react-router-dom"
import { LogOut } from "lucide-react" // nice logout icon

type AuthButtonProps = {
  collapsed?: boolean
}

export default function AuthButton({ collapsed }: AuthButtonProps) {
  const navigate = useNavigate()

  const handleLogout = async () => {
    try {
      await signOut(auth)
      setTimeout(() => navigate("/"), 1)
    } catch (error) {
      console.error("Error signing out:", error)
    }
  }

  return (
    <button
      onClick={handleLogout}
      className={`
        flex items-center justify-center gap-2 rounded-md transition-all
        ${collapsed ? "w-10 h-10 p-0" : "w-full px-4 py-2"}
        bg-[#034C53] text-white hover:bg-[#034C53]/80
      `}
    >
      <LogOut className="w-5 h-5" />
      {!collapsed && <span>Logout</span>}
    </button>
  )
}
