import Navbar from '../components/Navbar'
import BlogList from '../components/BlogList'

export default function Blogs(){
  return (
    <>
      <Navbar />
      <main className="container mt-6">
        <h1 className="text-2xl font-bold mb-4">Blogs</h1>
        <BlogList />
      </main>
    </>
  )
}
