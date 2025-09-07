import { useLocation } from "react-router-dom"


export const useRedirectPath = (fallback = "/home") => {
    const location = useLocation()
    return (location.state as any)?.from?.pathname || fallback
}
  