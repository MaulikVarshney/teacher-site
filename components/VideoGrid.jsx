import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'
import Link from 'next/link'

export default function VideoGrid(){
  const [videos, setVideos] = useState([])

  useEffect(()=> {
    let mounted = true
    async function load(){
      const { data, error } = await supabase.from('videos').select('*').eq('is_published', true).order('created_at', {ascending:false})
      if(error) console.error(error)
      else if(mounted) setVideos(data)
    }
    load()
    return ()=> mounted = false
  }, [])

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
      {videos.map(v => (
        <div key={v.id} className="bg-white p-3 rounded shadow">
          <img src={v.thumbnail_url || '/video-placeholder.png'} className="w-full h-40 object-cover rounded" alt={v.title}/>
          <h3 className="mt-2 font-semibold">{v.title}</h3>
          <p className="text-sm">{v.description?.slice(0,120)}</p>
          <Link href={`/watch/${v.id}`} className="text-blue-600 mt-2 inline-block">Watch</Link>
        </div>
      ))}
    </div>
  )
}
