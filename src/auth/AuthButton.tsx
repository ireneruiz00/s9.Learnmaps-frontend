import { signOut } from "firebase/auth";
import { auth } from "../firebase"; 
import { useNavigate } from "react-router-dom";

export default function AuthButton() {
  const navigate = useNavigate()

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setTimeout(() => navigate("/"), 1)
    } catch (error) {
      console.error("Error signing out:", error)
    }
  }

  return (
    <button
      onClick={handleLogout}
      className="bg-[#00303F] text-[#4BBFE0] border border-[#4BBFE0] font-semibold py-2 px-6 rounded hover:bg-[#00303F]/55 text-xl"
    >
      Logout
    </button>
  )
}