import Navbar from '../components/Navbar'
import QnA from '../components/QnA'

export default function QnAPage(){
  return (
    <>
      <Navbar />
      <main className="container mt-6">
        <h1 className="text-2xl font-bold mb-4">Questions & Answers</h1>
        <QnA />
      </main>
    </>
  )
}
