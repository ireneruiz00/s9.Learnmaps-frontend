import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useRedirectPath } from "../../auth/useRedirectPath" 
import { signup } from "../../auth/authServices"
import { updateProfile } from "firebase/auth"
import AuthForm from "../../auth/AuthForm"
import { API_URL } from "../../config"

function RegisterPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [photoUrl, setPhotoUrl] = useState("")
  const [error, setError] = useState("")
  const navigate = useNavigate()
  const from = useRedirectPath()

  const handleSignUp = async () => {
    try {
      const userCredential = await signup(email, password)
      const user = userCredential.user
    console.log("Registering with:", email, password)

    await fetch(`${API_URL}/user`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${await user.getIdToken()}`
      },
      body: JSON.stringify({
        firebaseUID: user.uid,
        firstName,
        lastName,
        photoUrl
      })
    })
      await updateProfile(user, {
      displayName: `${firstName} ${lastName}`,
      photoURL: photoUrl || undefined
      })

      await fetch(`${API_URL}/user/me`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${await user.getIdToken()}`
        },
        body: JSON.stringify({
          firstName,
          lastName,
          photoUrl
        })
      })
      navigate(from, { replace: true })
    } catch (err: any) {
      setError(err.message)
      console.error("Firebase error:", err.code, err.message)
    }
  }

  return (
    <div className="mt-50">
      <AuthForm
        title="Create account"
        error={error}
        onSubmit={handleSignUp}
        setEmail={(e) => setEmail(e.target.value)}
        setPassword={(e) => setPassword(e.target.value)}
        setFirstName={(e) => setFirstName(e.target.value)}
        setLastName={(e) => setLastName(e.target.value)}
        setPhotoUrl={(e) => setPhotoUrl(e.target.value)}
        isRegister={true}
        ctaText="You already have an account?"
        ctaLink="/login"
        ctaLinkText="Sign in here"
        buttonText="Sign Up"
      />
    </div>
  )
}

export default RegisterPage