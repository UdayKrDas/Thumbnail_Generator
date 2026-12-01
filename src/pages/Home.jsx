import { motion, spring, stagger } from "motion/react"
import robot from "../assets/robot-painting.png"
import { useNavigate } from "react-router"
import { Opacity } from "lucide-react"

function Home() {

  const navigate = useNavigate()

  const itemVariantsY = {
  hidden: { y: 50, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { type: "spring", stiffness: 180, damping: 20, mass: 2 },
  },
};

  return (
    <div 
    className="bg-[#605B51] min-h-screen px-10 py-5 md:px-15 lg:px-20">


    {/* Hero Section  */}

      <div className="flex flex-col lg:flex-row font-poppins">
        <div className="flex flex-col lg:w-1/2 items-start lg:items-start md:items-center justify-center gap-2 md:gap-5 md:mt-5">
          <h1 className="text-[#E6F082] font-bold text-5xl md:text-6xl lg:text-8xl md:text-center lg:text-start">Generate Thumbnails with AI</h1>
          <motion.div
          initial="hidden"
          animate="visible"
          transition={{ delayChildren: stagger(1) }}
          className="text-xs md:text-sm flex gap-5 text-[#E6F082]">
            <motion.span variants={itemVariantsY}>✓ Ready in seconds</motion.span>
            <motion.span variants={itemVariantsY}>✓ No design skills needed</motion.span>
          </motion.div>
          <button
          onClick={()=> navigate("/generate")}
          className="bg-[#E6F082]/80 px-6 md:px-12 lg:px-27 py-2 rounded-lg shadow-[5px_6px_#454040] active:inset-shadow-sm inset-shadow-black/20 active:scale-95">Generate Now</button>
        </div>

        <motion.div 
        initial={{y: 100, opacity: 0}}
        animate={{y: 0, opacity: 1}}
        viewport={{ once: true }}
        transition={{ type: "spring", stiffness: 250, damping: 70, mass: 1}}
        className="lg:w-1/2">
          <motion.img
          src={robot} alt="robot"
          animate={{ y: [0, -10, 0]}}
          transition={{
            duration: 3,
            ease: "easeInOut",
            repeat: Infinity
          }}
          className="h-auto md:w-140 lg:w-200"/>

        </motion.div>
      </div>

      
    </div>
  )
}

export default Home