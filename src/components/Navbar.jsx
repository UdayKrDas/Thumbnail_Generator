import { MenuIcon, XIcon } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { motion } from "motion/react";

import logo from "../assets/logo.png"
import { useAuth } from "../context/AuthContext";

function Navbar() {
    const {isLoggedIn, user, logout} = useAuth()
    const [isOpen, setIsOpen] = useState(false);
    const navigate = useNavigate()


  return (
    <div> 
        <motion.nav  
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 250, damping: 70, mass: 1 }}
          className="bg-[#454040] flex px-4 py-5 md:px-15 items-center justify-between font-poppins w-full"
        >
            <Link to='/' className="flex items-center justify-center gap-3 text-[#E6F082]">
                    <img 
                    src={logo} alt="logo"
                    className="h-8.5 w-auto hover:rotate-360 active:rotate-360 duration-300"
                    />
                    <h1 className="text-xl font-semibold">Thumb Gen</h1>
            </Link>   
            
            <div className="hidden md:flex items-center gap-5 text-[#E6F082]">
              <Link to='/' className="hover:text-amber-100 hover:scale-110 transition-all duration-200 ease-in-out hover:px-2">Home</Link>
              <Link to='/generate'  className="hover:text-amber-100 hover:scale-110 transition-all duration-200 ease-in-out hover:px-2">Generate</Link>

              {
                isLoggedIn ? <Link to='/my-generation'  className="hover:text-amber-100 hover:scale-110 transition-all duration-200 ease-in-out hover:px-2">My Generations</Link>  

                : <Link to='/login'  className="hover:text-amber-100 hover:scale-110 transition-all duration-200 ease-in-out hover:px-2">Login</Link> 
              }
            </div>

            <div className="flex items-center gap-2">
              {
                isLoggedIn ? (
                    <div className="relative group">
                        <button className="rounded-full size-8 bg-white/20 borer-2 border-white/10 text-[#E6F082] drop-shadow-[3px_5px_5px_black]">
                            {user?.name.charAt(0).toUpperCase()}
                        </button>
                        <div className="absolute hidden p-5 group-hover:block top-5 right-0 pt-4 min-h-30 bg-[#E6F082]/2 shadow-1 shadow-[4px_4px_5px_#454040] rounded active:block backdrop-blur-sm">
                            <button 
                            onClick={()=>logout()}
                            className="bg-white/20 border-2 border-white/10 px-5 py-1.5 rounded text-[#E6F082]  ">
                                Logout
                            </button>
                        </div>
                    </div>
              ) : (
                <button 
                onClick={()=> navigate('/login')}
                className="hidden md:block px-6 py-2.5 bg-[#D8D365]/90 hover:bg-[#D8D365] active:scale-95 transition-all rounded-xl">
                    Get Started
                </button>
              )}
              <button onClick={() => setIsOpen(true)} className="md:hidden">
                    <MenuIcon size={26} className="active:scale-90 transition text-[#D8D365] " />
                </button>
            </div>

            
            

            <div className={`fixed inset-0 z-100 bg-black/60 backdrop-blur flex flex-col items-center justify-center text-lg text-amber-200 font-bold gap-3 md:hidden transition-transform duration-400 ${isOpen ? "translate-x-0" : "-translate-x-full"}`}>

                    <Link onClick={() => setIsOpen(false)} to='/'className="bg-[#605B51] rounded-lg px-3 py-2 active:scale-90 active:text-amber-300">Home</Link>
                    <Link onClick={() => setIsOpen(false)} to='/generate'className="bg-[#605B51] rounded-lg px-3 py-2 active:scale-90 active:text-amber-300">Generate</Link>
                    {isLoggedIn ? <Link onClick={() => setIsOpen(false)} to='/my-generation'className="bg-[#605B51] rounded-lg px-3 py-2 active:scale-90 active:text-amber-300">My Generations</Link>
                    :
                    <div></div>
                
                    }
                    
                    {isLoggedIn ? 
                    <button onClick={()=>{setIsOpen(false); logout()}}>
                        Logout
                    </button>
                    :
                    <Link onClick={() => setIsOpen(false)} to='/login' className="bg-[#605B51] rounded-lg px-3 py-2 active:scale-90 active:text-amber-300">Login</Link>
                    }
                    

                
                <button onClick={() => setIsOpen(false)} className="active:ring-3 active:ring-white aspect-square size-10 p-1 items-center justify-center bg-[#D8D365] hover:bg-amber-400 active:scale-70 transition text-white rounded-md flex absolute top-5 right-8">
                    <XIcon />
                </button>
            </div>    
        
        </motion.nav>
    </div>
  )
}

export default Navbar