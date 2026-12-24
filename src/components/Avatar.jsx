import { useState } from 'react'

// Shows the photo, or the person's initials if there is no photo
export default function Avatar({ name, photo }) {
  const [failed, setFailed] = useState(false)
  const initials = name.split(' ').map((word) => word[0]).filter(Boolean).slice(0, 2).join('')

  return (
    <div className="avatar">
      {photo && !failed
        ? <img src={photo} alt={name} onError={() => setFailed(true)} />
        : <span>{initials}</span>}
    </div>
  )
}
