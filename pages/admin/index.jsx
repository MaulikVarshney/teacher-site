import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabaseClient'
import { useRouter } from 'next/router'
import Navbar from '../../components/Navbar'
import Link from 'next/link'

export default function Admin() {
    const [loading, setLoading] = useState(true)
    const [role, setRole] = useState(null)
    const router = useRouter()

    useEffect(() => {
        const checkAdmin = async () => {
            try {
                const { data } = await supabase.auth.getSession()
                if (!data.session) {
                    router.push('/login')
                    return
                }

                const { data: profile, error } = await supabase
                    .from('profiles')
                    .select('role')
                    .eq('id', data.session.user.id)
                    .single()

                if (error || profile.role !== 'admin') {
                    router.push('/')
                } else {
                    setRole('admin')
                }
            } catch (err) {
                console.error('Error checking admin role:', err)
                router.push('/login')
            } finally {
                setLoading(false)
            }
        }
        checkAdmin()
    }, [router])

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p className="text-gray-500">Loading...</p>
            </div>
        )
    }

    return (
        <>
            <Navbar />
            <main className="container mt-6">
                <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>
                <div className="space-y-3">
                    <Link href="/admin/add-video" className="inline-block px-4 py-2 bg-blue-600 text-white rounded">
                        Add Video
                    </Link>
                    <Link href="/admin" className="inline-block px-4 py-2 border rounded">
                        Manage Blogs (not implemented)
                    </Link>
                </div>
                <p className="mt-4 text-sm text-gray-600">
                    Welcome, Admin! You can now edit videos, blogs, and profile info.
                </p>
            </main>
        </>
    )
}