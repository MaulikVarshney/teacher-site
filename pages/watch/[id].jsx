import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabaseClient'
import Navbar from '../../components/Navbar'

export default function Watch(){
  const router = useRouter()
  const { id } = router.query
  const [video, setVideo] = useState(null)

  useEffect(()=> {
    if(!id) return
    supabase.from('videos').select('*').eq('id', id).single()
      .then(({data,error})=> { if(error) console.error(error); else setVideo(data) })
  }, [id])

  const getYouTubeId = (u)=>{
    try {
      const url = new URL(u)
      if(url.hostname.includes('youtube')) return url.searchParams.get('v') || url.pathname.split('/').pop()
      if(url.hostname.includes('youtu.be')) return url.pathname.slice(1)
    } catch(e){}
    return null
  }

  return (
    <>
      <Navbar />
      <main className="container mt-6">
        {!video ? <div>Loading...</div> : (
          <div>
            <h1 className="text-2xl font-bold">{video.title}</h1>
            <div className="mt-4">
              {getYouTubeId(video.external_url) ? (
                <iframe width="100%" height="480" src={`https://www.youtube.com/embed/${getYouTubeId(video.external_url)}`} title={video.title} allowFullScreen />
              ) : (
                <p>External link: <a href={video.external_url} target="_blank" rel="noreferrer">{video.external_url}</a></p>
              )}
            </div>
            <p className="mt-4">{video.description}</p>
          </div>
        )}
      </main>
    </>
  )
}
