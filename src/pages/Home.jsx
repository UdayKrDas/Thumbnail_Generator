import { easeInOut, motion, spring, stagger } from "motion/react"
import robot from "../assets/robot-painting.png"
import { useNavigate } from "react-router"

import BoltIcon from '@mui/icons-material/Bolt';
import PaletteIcon from '@mui/icons-material/Palette';
import AdsClickIcon from '@mui/icons-material/AdsClick';

function Home() {

  const navigate = useNavigate()

  const featuresData = [
    {
    id: 1,
    title: "Instant Generation",
    description: "Type your video title and get ready-to-use thumbnails in seconds."
  },
  {
    id: 2,
    title: "Easy Customization",
    description: "Browse our Thumbnail styles, choose your aspect ratio & color combination. You can also add Additional Details for even better accuracy."
  },
  {
    id: 3,
    title: "Built for More Clicks",
    description: "Designed with focus on every detail to grab attention and boost views."
  }
  ]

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

      <div className="mt-10 lg:mt-20">
        <motion.div className="flex flex-col items-center justify-center">
          <motion.h1 
          initial={{y: 30, opacity: 0}}
          whileInView={{y:0, opacity: 1}}
          viewport={{ once: true }}
          transition={{
            duration: 0.5,
            ease: easeInOut
          }}
          className="text-xl md:text-2xl text-[#E6F082] font-semibold ">Thumb Gen Features</motion.h1>
          <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ delayChildren: stagger(0.5) }}
          className="flex flex-col md:flex-row gap-4 mt-5 lg:gap-7">
            {featuresData.map( (e) => (
              <motion.div variants={itemVariantsY} key={e.id} 
              
              className="bg-black/60 rounded-xl px-6 py-9 min-h-20 group shadow-[4px_3px_0px_black] flex flex-col justify-normal mb-2 w-70 md:w-60 hover:scale-102 duration-300 ease-in-out active:scale-95 lg:w-80" >
                <h1 className="text-[#E6F082]/70 text-xl font-bold drop-shadow-amber-300 drop-shadow-[1px_2px_5px]/60 group-hover:drop-shadow-[1px_1px_9px]/100 group-hover:scale-105 duration-200 mb-2">{e.title}</h1>
                <p className="text-[#E6F082]/40">{e.description}</p>
              </motion.div>
            ) )}
          </motion.div>

        </motion.div>
      </div>
    
    </div>
  )
}

export default Home