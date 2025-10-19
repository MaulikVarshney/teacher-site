import Navbar from '../components/Navbar'
import ProfileCard from '../components/ProfileCard'
import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'

export default function Home(){
  const [profile, setProfile] = useState(null)

  useEffect(()=> {
    // load the first profile (teacher) for MVP
    async function load(){
      const { data } = await supabase.from('profiles').select('*').limit(1).single()
      setProfile(data)
    }
    load()
  }, [])

  return (
    <>
      <Navbar />
      <main className="container mt-6">
        <ProfileCard profile={profile} />
      </main>
    </>
  )
}
