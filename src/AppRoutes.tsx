import { Routes, Route } from "react-router-dom"
import HomePage from "./pages/HomePage"
import LandingPage from "./pages/LandingPage"
import ExplorerPage from "./pages/ExplorerPage"
import YourLM from "./pages/YourLM"
import FormPage from "./pages/FormPage"
import LearnmapPage from "./pages/LearnmapPage"

function AppRoutes() {
  return (
    <Routes>
        <Route path='/' element={<LandingPage/>}/>
        <Route path='/home' element={<HomePage/>}/>
        <Route path='/explorer' element={<ExplorerPage/>}/>
        <Route path='/your-learnmaps' element={<YourLM/>}/>
        <Route path='/form-create-learnmap' element={<FormPage/>}/>
        <Route path='/learnmap' element={<LearnmapPage/>}/> {/*/title? */}
    </Routes>
  )
}

export default AppRoutes