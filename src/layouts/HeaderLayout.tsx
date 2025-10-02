import { Outlet } from "react-router-dom"
import Header from "../components/header/Header"


function HeaderLayout() {
  return (
    <>
        <Header/>
        <div
        className={`transition-all duration-200 ml-2 md:ml-14`} 
      >
        <Outlet />
      </div>
    </>
  )
}

export default HeaderLayout