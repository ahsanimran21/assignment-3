import { MapPin, PhoneCall } from 'lucide-react'
import Avatar from './Avatar.jsx'

export default function ContactCard({ contact, onView }) {
  return (
    <article className="card">
      <Avatar name={contact.name} photo={contact.photo} />
      <h2>{contact.name}</h2>
      <p><MapPin size={14} className="red" /> {contact.location}</p>
      <p><PhoneCall size={14} className="green" /> {contact.phone}</p>
      <button className="btn outline" onClick={() => onView(contact)}>View Profile</button>
    </article>
  )
}
