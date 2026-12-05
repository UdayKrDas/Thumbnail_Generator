import { Route, Routes, useLocation } from "react-router"
import Home from "./pages/Home"
import Generate from "./pages/Generate"
import MyGeneration from "./pages/MyGeneration"
import YoutubePreview from "./pages/YoutubePreview"
import Login from "./pages/Login"
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import { useEffect } from "react"
import {Toaster} from 'react-hot-toast'
import LenisScroll from "./components/LenisScroll"


function App() {

  const{pathName} = useLocation() 
  
  useEffect(()=>{
    window.scrollTo(0,0)
  },[pathName])

  return (
    <div>
      
      <Toaster />
      <LenisScroll />
      <Navbar/>

      <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/generate" element={<Generate />} />
          <Route path="/generate/:id" element={<Generate />} />
          <Route path="/my-generation" element={<MyGeneration />} />
          <Route path="/preview" element={<YoutubePreview />} />
          <Route path="/login" element={<Login />} />
      </Routes>

      <Footer/>  
    </div>
  )
}

export default App