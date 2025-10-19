import Navbar from '../components/Navbar'
import VideoGrid from '../components/VideoGrid'

export default function Videos(){
  return (
    <>
      <Navbar />
      <main className="container mt-6">
        <h1 className="text-2xl font-bold mb-4">Videos</h1>
        <VideoGrid />
      </main>
    </>
  )
}
