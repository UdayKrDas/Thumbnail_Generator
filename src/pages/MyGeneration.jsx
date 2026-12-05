import { useEffect, useState } from "react"
import {dummyThumbnails} from "../assets/assets"
import { Link, useNavigate } from "react-router"
import { ArrowUpRightIcon, DownloadIcon, TrashIcon } from "lucide-react"
import toast from "react-hot-toast"
import api from "../configs/api"
import { useAuth } from "../context/AuthContext"

function MyGeneration() {

  const {isLoggedIn} = useAuth()
  const navigate = useNavigate()

  const aspectRatioClassMap = {
    '16:9': 'aspect-video',
    '1:1': 'aspect-square',
    '9:16': 'aspect-[9:16]',
  }

  const [thumbnails, setThumbnails] = useState([])
  const [loading, setLoading] = useState(false)

  const fetchThumbnails = async () =>{
    try {
      setLoading(true)
      const {data} = await api.get('/api/user/thumbnails')
      setThumbnails(data.thumbnails || [])
    } catch (error) {
      console.error(error);
      toast.error(error?.response?.data?.message || error.message)
    }
    finally{
      setLoading(false);
    }
  }

  const handleDownload = (image_url)=>{
    const link =  document.createElement('a');
        link.href = image_url.replace('/upload', '/upload/fl_attachment')
        document.body.appendChild(link)
        link.click()
        link.remove()
  }

  const handleDelete = async (id)=>{
    try {

      const confirm = window.confirm('Are you sure to delete this thumbnail ?')
      if(!confirm) return;

      const {data} = await api.delete(`/api/thumbnail/delete/${id}`)
      toast.success(data.message)
      setThumbnails(thumbnails.filter((t)=> t._id !== id))
    } catch (error) {
      console.error(error);
      toast.error(error?.response?.data?.message || error.message)
    }
  }

  useEffect(()=>{
    if(isLoggedIn){

      fetchThumbnails()
    }
  }, [isLoggedIn])


  return (
    <div className="mt-32 min-h-screen px-6 md:px-16 lg:px-24 xl:px-32 font-poppins">

      {/* Header  */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-[#E6F082]">My Generations</h1>
        <p className="text-sm text-zinc-400 mt-2">Manage all your generated thumbnails</p>
      </div>

      {/* Loading  */}
      {loading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({length: 6}).map((_, i)=>(
            <div key={i} className="rounded-2xl bg-white/6 border border-[#E6F082]/10 animate-pulse h-[260px]" />
          ))}
        </div>
      )}

      {/* Empty State  */}
      {!loading && thumbnails.length === 0 && (
        <div className="text-center py-24">
          <h3 className="text-lg font-semibold text-zinc-200">No thumbnails yet</h3>
          <p className="text-sm text-zinc-400 mt-2">Generate thumbnails to see it here</p>
        </div>
      )}

      {/* Grid  */}
      {!loading && thumbnails.length > 0 && (
        <div className="columns-1 sm:columns-2 lg:columns-3 2xl:columns-4 gap-8">
          {thumbnails.map((thumb)=>{
            const aspectClass = aspectRatioClassMap[thumb.aspect_ratio || '16:9' ];
            
            return (
              <div key={thumb._id} onClick={()=> navigate(`/generate/${thumb._id}`)}
              className="mb-8 group relative cursor-pointer rounded-2xl bg-white/6 border border-white/10 transition shadow-xl break-inside-avoid"
              >
                {/* Image  */}
                <div className={`relative overflow-hidden rounded-t-2xl 4{aspectClass} bg-black`}>
                  {thumb.image_url ? (
                    <img src={thumb.image_url} alt={thumb.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-sm text-zinc-400">
                      {thumb.isGenerating ? 'Generating...' : 'No image'}
                    </div>
                  )}

                  {thumb.isGenerating && <div className="absolute inset-0 bg-black/50 flex items-center justify-center text-sm font-medium text-white">Generating...</div>}
                </div>

                {/* Content  */}
                <div className="p-4 space-y-2">
                  <h3 className="text-sm font-semibold text-zinc-100 line-clamp-2">{thumb.title}</h3>
                  <div className="flex flex-wrap gap-2 text-xs text-zinc-400">
                    <span className="px-2 py-0.5 rounded bg-white/8 text-[#E6F082]/60">{thumb.style}</span>
                    <span className="px-2 py-0.5 rounded bg-white/8 text-[#E6F082]/60">{thumb.color_scheme}</span>
                    <span className="px-2 py-0.5 rounded bg-white/8 text-[#E6F082]/60">{thumb.aspect_ratio}</span>
                  </div>
                  <p className="text-xs text-zinc-400">{new Date(thumb.createdAt).toDateString()}</p>
                </div>

                <div onClick={(e)=> e.stopPropagation()} className="absolute bottom-2 right-2 max-sm:flex sm:hidden group-hover:flex gap-1.5">

                  <TrashIcon
                  onClick={()=> handleDelete(thumb._id)}
                  className="size-6 bg-black/50 p-1 rounded hover:bg-[#E6F082] transition-all text-[#E6F082]/80 hover:text-black" />
                  
                  <DownloadIcon
                  onClick={()=> handleDownload(thumb.image_url)}
                  className="size-6 bg-black/50 p-1 rounded hover:bg-[#E6F082] transition-all text-[#E6F082]/80 hover:text-black" />

                  <Link target="_blank" to={`/preview?thumbnail_url=${thumb.image_url}&title=${thumb.title}`}>

                    <ArrowUpRightIcon className="size-6 bg-black/50 p-1 rounded hover:bg-[#E6F082] transition-all text-[#E6F082]/80 hover:text-black" />
                  </Link>
                </div>
              </div>
            )
          })}
        </div>
      )}

    </div>
  )
}

export default MyGeneration