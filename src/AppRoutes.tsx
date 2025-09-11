import { Routes, Route } from "react-router-dom"
import HomePage from "./pages/HomePage"
import LandingPage from "./pages/LandingPage"
import ExplorerPage from "./pages/ExplorerPage"
import YourLM from "./pages/UsersLearnmapsPage"
import FormPage from "./pages/FormPage"
import LearnmapViewPage from "./pages/LearnmapViewPage"
import ProtectedRoute from "./ProtectedRoutes"
import LoginPage from "./pages/auth/LoginPage"
import RegisterPage from "./pages/auth/RegisterPage"
import HeaderLayout from "./layouts/HeaderLayout"
import LearnmapCanvasPage from "./pages/LearnmapCanvasPage"

function AppRoutes() {
  return (
    <Routes>
        <Route path='/' element={<LandingPage/>}/>
        <Route path='/login' element={<LoginPage/>}/>
        <Route path='/signup' element={<RegisterPage/>}/>
        <Route element={<HeaderLayout/>}>
          <Route path='/home' element={<ProtectedRoute><HomePage/></ProtectedRoute>}/>
          <Route path='/explorer' element={<ProtectedRoute><ExplorerPage/></ProtectedRoute>}/>
          <Route path='/your-learnmaps' element={<ProtectedRoute><YourLM/></ProtectedRoute>}/>
          <Route path='/form-create-learnmap' element={<ProtectedRoute><FormPage/></ProtectedRoute>}/>
          <Route path='/learnmap/:id' element={<ProtectedRoute><LearnmapCanvasPage/></ProtectedRoute>}/> {/*/title? */}
          <Route path='/learnmap-view' element={<ProtectedRoute><LearnmapViewPage/></ProtectedRoute>}/>
        </Route>
    </Routes>
  )
}

export default AppRoutes