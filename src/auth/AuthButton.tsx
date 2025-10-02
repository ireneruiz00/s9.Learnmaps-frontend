import { signOut } from "firebase/auth"
import { auth } from "../firebase"
import { useNavigate } from "react-router-dom"
import { LogOut } from "lucide-react"
import { Button } from "../components/ui/shadcn/ui/button"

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
    <Button onClick={handleLogout} variant="outline" radius="lg" className="w-full">
      <LogOut className="w-5 h-5" />
      {!collapsed && <span>Logout</span>}
    </Button>
  )
}
