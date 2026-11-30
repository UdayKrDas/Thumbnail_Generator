import { Route, Routes } from "react-router"
import Home from "./pages/Home"
import Generate from "./pages/Generate"
import MyGeneration from "./pages/MyGeneration"
import YoutubePreview from "./pages/YoutubePreview"
import Login from "./pages/Login"
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"


function App() {
  return (
    <div>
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