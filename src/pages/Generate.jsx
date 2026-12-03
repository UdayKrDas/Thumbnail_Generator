import { useEffect, useState } from "react";
import { useParams } from "react-router"
import AspectRatioSelector from "../components/AspectRatioSelector";
import { colorSchemes, dummyThumbnails } from "../assets/assets";
import StyleSelector from "../components/StyleSelector";
import ColorSchemeSelector from "../components/ColorSchemeSelector";
import PreviewPanel from "../components/PreviewPanel";

function Generate() {
  
 const {id} = useParams();
 const [title, setTitle] = useState('')
 const [additionalDetails, setAdditionalDetails] = useState('')
 const [thumbnail, setThumbnail] = useState(null)
 const [loading, setLoading] = useState(false)

 const [aspectRatio, setAspectRatio] = useState('16:9')
 const [colorSchemeId, setColorSchemeId] = useState(colorSchemes[0].id)
 const [style, setStyle] = useState('Bold & Graphic')

 const [styleDropdownOpen, setStyleDropdownOpen] = useState(false)

 const handleGenerate = async () => {

 }

 const fetchThumbnail = async () => {
    if(id){
      const thumbnail = dummyThumbnails.find((thumbnail) => thumbnail._id === id );
      setThumbnail(thumbnail)
      setAdditionalDetails(thumbnail.user_prompt)
      setTitle(thumbnail.title)
      setColorSchemeId(thumbnail.color_scheme)
      setAspectRatio(thumbnail.aspect_ratio)
      setStyle(thumbnail.style)
      setLoading(false)
    }
 }

 useEffect(() => {
  if(id){
    fetchThumbnail()
  }
 }, [id])

  return (
    <div className="pt-24 min-h-screen font-poppins -mt-25">
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-28 lg:pb-8">
        <div className="grid lg:grid-cols-[600px_1fr] gap-8">

          {/* Left side  */}
          <div>
            <div className="p-6 rounded-2xl bg-white/8 border border-white/10 shadow-xl pb-10">
              <h2 className="text-lg font-semibold text-zinc-100 mb-4">Preview</h2>
              <PreviewPanel thumbnail={thumbnail}
              isLoading={loading}
              aspectRatio={aspectRatio}
              />
            </div>
          </div>

          {/* Right Side  */}
          <div className={`space-y-6 ${id && 'pointer-events-none'}`}>
            <div className="p-6 rounded-2xl bg-white/8 border border-white/12 shadow-xl space-y-6 ">
              <div>
                <h2 className="text-xl font-bold text-[#E6F082] mb-1">Generate Your Thumbnail</h2>
                <p className="text-sm text-zinc-300">Type your idea & AI will handle the rest</p>
              </div>

              <div className="space-y-5">
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-[#E6F082]/80">Title or Topic</label>
                  <input type="text" value={title} onChange={(e)=> setTitle(e.target.value)} maxLength={100} placeholder="eg. Top 10 Funniest Moments" className="w-full px-4 py-3 rounded-lg border border-white/12 bg-black/20 text-[#E6F082]/90 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#E6F082]"/>
                  <div className="flex justify-end">
                    <span className="text-xs font-semibold text-[#E6F082]/40 ">{title.length}/100</span>
                  </div>
                </div>
              </div>

              {/* Aspect Ratio  */}
              <AspectRatioSelector value={aspectRatio} onChange={setAspectRatio}/>


              {/* Styles  */}
              <StyleSelector value={style} onChange={setStyle} isOpen={styleDropdownOpen} setIsOpen={setStyleDropdownOpen} />


              {/* Color Palette  */}
              <ColorSchemeSelector value={colorSchemeId} onChange={setColorSchemeId} />


              {/* Details  */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-[#E6F082]/80">
                  Additional Details <span className="text-zinc-400 text-xs font-semibold">| optional</span>
                </label>
                <textarea value={additionalDetails} onChange={(e) => setAdditionalDetails(e.target.value)} rows={3} placeholder="Enter additional details such as mood, style or preference" className="w-full resize-none px-4 py-3 rounded-lg border border-white/10 bg-black/10 text-[#E6F082]/60 placeholder:text-zinc-400/80 text-sm focus:outline-none focus:ring-2 focus:ring-[#E6F082] "></textarea>
              </div>


              {/* Button  */}
              {!id && (
                <button onClick={handleGenerate} className="text-[15px] w-full py-3.5 rounded-xl font-medium bg-linear-to-b from-[#E6F082] to-amber-500 hover:from-amber-600 disabled:cursor-not-allowed transition-colors ">
                  {loading ? 'Generating...' : 'Generate Thumbnail'}
                </button>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default Generate