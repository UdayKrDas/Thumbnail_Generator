import { MenuIcon, XIcon } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { motion } from "motion/react";

function Navbar() {

    const [isOpen, setIsOpen] = useState(false);
    const navigate = useNavigate()


  return (
    <div> 
        <motion.nav  
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 250, damping: 70, mass: 1 }}
          className="bg-[#605B51] flex px-4 py-5 md:px-10 items-center justify-between font-poppins"
        >
            <Link to='/' className="flex items-center justify-center gap-3 text-[#E6F082]">
                    <img 
                    src="/logo.png" alt="logo"
                    className="h-8.5 w-auto"
                    />
                    <h1 className="text-xl font-semibold">Thumb Gen</h1>
            </Link>   
            
            <div className="hidden md:flex items-center gap-5 text-[#E6F082]">
              <Link to='/'>Home</Link>
              <Link to='/generate' >Generate</Link>
              <Link to='/my-generation' >My Generations</Link>  
            </div>

            <button 
                onClick={()=> navigate('/login')}
                className="hidden md:block px-6 py-2.5 bg-pink-600 hover:bg-pink-700 active:scale-95 transition-all rounded-full">
                    Get Started
            </button>
        
        </motion.nav>
    </div>
  )
}

export default Navbar