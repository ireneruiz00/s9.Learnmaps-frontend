import logoIcon from "../assets/logoRecapp.png";
import AuthForm from "../auth/AuthForm";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useRedirectPath } from "../auth/useRedirectPath";
import { login } from "../auth/authServices";

function LandingPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const navigate = useNavigate()
  const from = useRedirectPath()

  const handleLogin = async () => {
    try {
      await login(email, password)
      navigate(from, { replace: true })
    } catch (err: any) {
      setError(err.message)
    }
  }
  //hacerlo responsive (mobile authbutton)
  return (
    <div className="p-6 max-w-7xl mx-auto flex justify-center items-center">
      <div className="mt-5">
        <img src={logoIcon} alt="Recapp-logo" className="h-150 w-auto" />
      </div>
      <div className="ml-50 mt-40">
        <AuthForm
        title="Sign In"
        error={error}
        onSubmit={handleLogin}
        setEmail={(e) => setEmail(e.target.value)}
        setPassword={(e) => setPassword(e.target.value)}
        isRegister={false}
        ctaText="You don't have an account?"
        ctaLink="/signup"
        ctaLinkText="Sign up here"
        buttonText="Sign In"/>
      </div>
      
    </div>

  )
}

export default LandingPage