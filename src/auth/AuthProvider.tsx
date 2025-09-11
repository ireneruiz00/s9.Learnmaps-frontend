import { createContext, useContext, useEffect, useState } from "react"
import { onAuthStateChanged } from "firebase/auth"
import type { User } from "firebase/auth"
import type { AuthContextType, UserProfile } from "./authTypes"
import { auth } from "../firebase"
import { API_URL } from "../config"


const AuthContext = createContext<AuthContextType>({
  user: undefined,
  profile: null,
})

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null | undefined>(undefined)
  const [loading, setLoading] = useState(true)
  const [profile, setProfile] = useState<UserProfile | null>(null)

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
  console.log("Firebase user:", firebaseUser)
  setUser(firebaseUser)
  setLoading(false)
  if (!firebaseUser) {
    setProfile(null)
    setLoading(false)
    return
  }

  try {
    const token = await firebaseUser.getIdToken()
    const res = await fetch(`${API_URL}/api/user/me`, {
      headers: { Authorization: `Bearer ${token}` },
    })

    if (res.ok) {
      const data = await res.json()
      setProfile(data)
    } else {
      setProfile(null)
    }
  } catch (err) {
    console.error(err)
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
