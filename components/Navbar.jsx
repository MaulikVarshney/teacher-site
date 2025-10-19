import { supabase } from '../lib/supabaseClient'
import { useRouter } from 'next/router'
import Link from 'next/link'

export default function Navbar() {
  const router = useRouter()

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/login')
  }

  return (
      <nav className="bg-white shadow">
        <div className="container flex items-center justify-between py-3">
          <div className="text-xl font-bold">
            <Link href="/">TeacherSite</Link>
          </div>
          <div className="space-x-4">
            <Link href="/videos">Videos</Link>
            <Link href="/blogs">Blogs</Link>
            <Link href="/qna">Q&A</Link>
            <Link href="/admin">Admin</Link>
            <button
                onClick={handleLogout}
                className="bg-red-500 text-white px-2 py-1 rounded"
            >
              Logout
            </button>
          </div>
        </div>
      </nav>
  )
}
