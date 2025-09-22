import { createContext, useContext, useEffect, useState } from "react"
import { onAuthStateChanged, onIdTokenChanged } from "firebase/auth"
import type { User } from "firebase/auth"
import type { AuthContextType, UserProfile } from "./authTypes"
import { auth } from "../firebase"
import { apiClient } from "../services/apiClient"

const AuthContext = createContext<AuthContextType>({
  user: undefined,
  profile: null,
})

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null | undefined>(undefined)
  const [loading, setLoading] = useState(true)
  const [profile, setProfile] = useState<UserProfile | null>(null)

  useEffect(() => {
    const unsubscribe = onIdTokenChanged(auth, async (firebaseUser) => {
    console.log("Firebase user:", firebaseUser)
    setUser(firebaseUser)

    if (!firebaseUser) {
      setProfile(null)
      setLoading(false)
      return
    }

  try {
        //Actualiza el token en apiClient
        const token = await firebaseUser.getIdToken()
        console.log("Token enviado al backend:", token.slice(0,20) + "...")

        apiClient.defaults.headers.common["Authorization"] = `Bearer ${token}`
        
        //delay para asegurar que el token se setea
        await new Promise(resolve => setTimeout(resolve, 100))
        // Pide el perfil al backend
        const res = await apiClient.get("/user/me")
        setProfile(res.data)
      } catch (err: any) {
        console.error("Error fetching profile:", err)
        console.error("Error details:", err.response?.data)
        setProfile(null)
      } finally {
        setLoading(false)
      }
    })
    return unsubscribe
  }, [])

  return (
    <AuthContext.Provider value={{ user, profile }}>{loading ? <p>Loading...</p> : children}</AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
