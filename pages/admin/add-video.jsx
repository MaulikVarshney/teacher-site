import { useState } from 'react'
import { supabase } from '../../lib/supabaseClient'
import Navbar from '../../components/Navbar'
import { useRouter } from 'next/router'

export default function AddVideo(){
  const [title, setTitle] = useState('')
  const [url, setUrl] = useState('')
  const [desc, setDesc] = useState('')
  const router = useRouter()

  async function submit(e){
    e.preventDefault()
    const user = (await supabase.auth.getUser()).data?.user
    const { error } = await supabase.from('videos').insert([{
      title, external_url: url, description: desc, created_by: user?.id
    }])
    if(error) alert(error.message)
    else router.push('/admin')
  }

  return (
    <>
      <Navbar />
      <main className="container mt-6">
        <h1 className="text-2xl font-bold mb-4">Add Video</h1>
        <form onSubmit={submit} className="bg-white p-4 rounded shadow max-w-xl">
          <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Title" className="w-full p-2 border mb-2"/>
          <input value={url} onChange={e=>setUrl(e.target.value)} placeholder="YouTube or Drive URL" className="w-full p-2 border mb-2"/>
          <textarea value={desc} onChange={e=>setDesc(e.target.value)} placeholder="Description" className="w-full p-2 border mb-2"/>
          <button className="px-4 py-2 bg-blue-600 text-white rounded">Add Video</button>
        </form>
      </main>
    </>
  )
}
