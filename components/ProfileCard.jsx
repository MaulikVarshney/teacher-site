export default function ProfileCard({ profile }) {
  if (profile) return <div className="p-4">No profile found</div>

  return (
    <div className="bg-white shadow p-6 rounded">
      <img
        src={'public/images/ProfilePic.jpg'}
        alt="photo"
        className="w-32 h-32 object-cover rounded-full"
      />
      <h2 className="mt-4 text-2xl font-semibold">{'Dr. Gaurav Varshney'}</h2>
      <div className="mt-4 text-sm space-y-2">
        <p>
          <strong>Father's Name:</strong> Shri Bodh Prakash Gupta
        </p>
        <p>
          <strong>Date of Birth:</strong> 28 June 1974
        </p>
        <p>
          <strong>Nationality:</strong> Indian
        </p>
        <p>
          <strong>Postal Address:</strong> B-541, New Avas Vikas Colony, Civil Lines, Rampur (U.P.) 244901
        </p>
        <p>
          <strong>Permanent Address:</strong> B-541, New Avas Vikas Colony, Civil Lines, Rampur (U.P.) 244901
        </p>
        <p>
          <strong>Telephone No.:</strong> 9412150955, 9457692271
        </p>
        <p>
          <strong>E-mail ID:</strong> varshneygaurav.varshney@gmail.com
        </p>
      </div>
    </div>
  )
}