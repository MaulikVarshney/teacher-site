import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'
import Link from 'next/link'

export default function BlogList(){
  const [blogs, setBlogs] = useState([])

  useEffect(()=> {
    supabase.from('blogs').select('*').order('created_at',{ascending:false})
      .then(({data,error})=> { if(error) console.error(error); else setBlogs(data) })
  }, [])

  return (
    <div>
      {blogs.map(b => (
        <div key={b.id} className="bg-white p-4 rounded shadow mb-3">
          <h3 className="font-semibold text-lg"><Link href={`/blogs/${b.slug}`}>{b.title}</Link></h3>
          <p className="text-sm mt-1">{b.content?.slice(0,150)}...</p>
        </div>
      ))}
    </div>
  )
}
