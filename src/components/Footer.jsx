
import { motion } from 'motion/react'
import logo from "../assets/logo.png"
import { Link } from 'react-router'
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';


function Footer() {
  return (
    <footer className='bg-[#454040] px-5 py-5 md:px-15 lg:px-20 min-h-50 font-poppins w-full'>
      <div
        className=" flex  items-start justify-between mb-6 md:px-5">
        <div >
          <Link to='/' onClick={()=> scrollTo(0, 0)} className="flex items-center justify-center gap-3 text-[#E6F082]">
            <img src={logo} alt="logo"
            className="h-8.5 w-auto hover:scale-110 active:rotate-360 duration-300"
            />
            <h1 className="hidden md:block text-xl font-semibold">Thumb Gen</h1>
          </Link>
        </div>

        <div className='flex justify-between gap-15 '>
          <div className='text-[#E6F082]/50 flex flex-col gap-1 md:gap-0'>
          <Link to='/' onClick={()=> scrollTo(0,0)} className='hover:text-[#E6F082] hover:py-0.5 hover:scale-105 active:scale-98 duration-100 ease-in'>Home</Link>
          <Link to='/generate' onClick={()=> scrollTo(0,0)} className='hover:text-[#E6F082] hover:py-0.5 hover:scale-105 active:scale-98 duration-100 ease-in'>Generate</Link>
          <Link to='/my-generation' onClick={()=> scrollTo(0,0)} className='hover:text-[#E6F082] hover:py-0.5 hover:scale-105 active:scale-98 duration-100 ease-in'>My Generations</Link>
          <Link to='/login' onClick={()=> scrollTo(0,0)} className='hover:text-[#E6F082] hover:py-0.5 hover:scale-105 active:scale-98 duration-100 ease-in'>Login</Link>
        </div>

        <div className='flex flex-col items-end'>
          <h1 className='text-[#E6F082]/70'>socials</h1>
          <div className='bg-black/40 rounded-lg px-4 py-2 flex gap-3 -mx-2 w-25 justify-between'>
            <a href="https://github.com/UdayKrDas " target="_blank" rel="noopener noreferrer" 
            className='text-[#E6F082]/70 hover:text-[#E6F082] hover:scale-110 transition-all duration-200 active:text-[#E6F082]/40 active:scale-95' ><GitHubIcon/></a>
            <a href="https://www.linkedin.com/in/uday-kumar-das-7a14a0267/" 
            target="_blank" rel="noopener noreferrer"
            className='text-[#E6F082]/70 hover:text-[#E6F082] hover:scale-110 transition-all duration-200 active:text-[#E6F082]/40 active:scale-95' ><LinkedInIcon/></a>
          </div>
        </div>
          
        </div>
      </div>
      <hr className='text-[#E6F082]/20 mb-2' />
      <div className='text-[#E6F082]/60 text-xs text-center md:flex md:justify-between'>
        <p>© Thumb Gen. All rights reserved</p>
        <p>Made by Uday Kumar Das</p>
      </div>
    </footer>
  )
}

export default Footer