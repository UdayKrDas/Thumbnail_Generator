import { DownloadIcon, ImageIcon, Loader2Icon } from "lucide-react"


function PreviewPanel({thumbnail, isLoading, aspectRatio}) {

    const aspectClasses = {
        '16:9': 'aspect-video',
        '1:1': 'aspect-square',
        '9:16': 'aspect-[9:16]',
    }


    const onDownload = ()=>{
        if(!thumbnail?.image_url) return;
        const link =  document.createElement('a');
        link.href = thumbnail?.image_url.replace('/upload', '/upload/fl_attachment')
        document.body.appendChild(link)
        link.click()
        link.remove()
    }

  return (
    <div className="relative mx-auto w-full max-w-2xl">
        <div className={`relative overflow-hidden ${aspectClasses[aspectRatio]}`}>
            {/* Loading State  */}
            {isLoading && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-black/25">
                    <Loader2Icon className="size-8 animate-spin text-zinc-400"/>
                    <div className="text-center">
                        <p className="text-sm font-medium text-zinc-200">Thumb Gen is painting your thumbnail...</p>
                        <p className="mt-1 text-xs text-zinc-400">may take 10-20 seconds</p>
                    </div>
                </div>
            )}

            {/* Image preview  */}
            {!isLoading && thumbnail?.image_url && (
                <div className="group relative h-full w-full">
                    <img src={thumbnail?.image_url} alt={thumbnail.title}
                    className="h-full w-full object-cover"
                    />

                    <div className="absolute -inset-3 flex items-end justify-center bg-black/10">
                        <button
                        onClick={onDownload}
                        type="button"
                        className="mb-6 flex items-center gap-2 rounded-md px-5 py-2.5 text-xs font-medium transition bg-[#454040]/20 ring-2 ring-[#E6F082]/50 backdrop-blur-xs hover:scale-105 active:scale-95 text-[#E6F082] shadow-[5px_4px_0px_black] hover:inset-shadow-sm inset-shadow-[#E6F082] hover:bg-[#454040]/80 text-shadow-[2px_1px_10px_black]"
                        >
                            <DownloadIcon className="size-4"/>
                            Download
                        </button>
                    </div>
                </div>
            )}

            {/* Empty state  */}
            {!isLoading && !thumbnail?.image_url && (
                <div className="absolute inset-0 m-2 flex flex-col items-center justify-center gap-4 rounded-lg border-2 border-dashed border-white/20 bg-black/25">
                    <div className="max-sm:hidden flex size-20 items-center justify-center rounded-full bg-white/10">
                        <ImageIcon className="size-10 text-white opacity-50"/>
                    </div>

                    <div className="px-4 text-center">
                        <p className="font text-zinc-200">Generate your first thumbnail</p>
                        <p className="mt-1 text-xs text-zinc-400">Fill the form & click Generate</p>
                    </div>

                </div>
            )}
            
        </div>
    </div>
  )
}

export default PreviewPanel