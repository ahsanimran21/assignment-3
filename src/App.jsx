import { useEffect, useState } from 'react'
import { ChevronRight, MapPin, Menu, PhoneCall, Plus, Search, Trash2 } from 'lucide-react'
import Sidebar from './components/Sidebar.jsx'
import ContactCard from './components/ContactCard.jsx'
import Avatar from './components/Avatar.jsx'
import Modal from './components/Modal.jsx'
import AddContactForm from './components/AddContactForm.jsx'
import { addContact, deleteContact, getContacts } from './lib/contactsApi.js'

export default function App() {
  const [page, setPage] = useState('Contacts')
  const [contacts, setContacts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState(null)
  const [adding, setAdding] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    getContacts()
      .then(setContacts)
      .catch((err) => setError(`Could not load contacts: ${err.message}`))
      .finally(() => setLoading(false))
  }, [])

  const query = search.trim().toLowerCase()
  const visible = contacts.filter((c) =>
    `${c.name} ${c.location} ${c.phone}`.toLowerCase().includes(query),
  )

  async function handleAdd(contact) {
    const saved = await addContact(contact)
    setContacts((list) => [...list, saved])
    setAdding(false)
  }

  async function handleDelete(contact) {
    if (!window.confirm(`Delete ${contact.name}?`)) return
    setError('')
    try {
      await deleteContact(contact.id)
      setContacts((list) => list.filter((c) => c.id !== contact.id))
    } catch (err) {
      setError(`Could not delete: ${err.message}`)
    }
    setSelected(null)
  }

  function openPage(name) {
    setPage(name)
    setMenuOpen(false)
  }

  return (
    <div className="layout">
      <Sidebar page={page} onSelect={openPage} isOpen={menuOpen} />
      {menuOpen && <div className="backdrop" onClick={() => setMenuOpen(false)} />}

      <div className="content">
        <header className="topbar">
          <button className="icon-btn menu-btn" onClick={() => setMenuOpen(true)} aria-label="Open menu">
            <Menu size={20} />
          </button>
          {page === 'Contacts' && (
            <>
              <div className="search">
                <Search size={16} />
                <input
                  type="search"
                  placeholder="Search contacts..."
                  aria-label="Search contacts"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
              <button className="btn primary add-btn" onClick={() => setAdding(true)}>
                <Plus size={16} /> <span>Add Contact</span>
              </button>
            </>
          )}
        </header>

        <main>
          <div className="page-head">
            <h1>{page}</h1>
            <div className="breadcrumb">Apps <ChevronRight size={14} /> {page}</div>
          </div>

          {page !== 'Contacts' ? (
            <p className="message">{page} page is coming soon.</p>
          ) : (
            <>
              {error && <p className="error" role="alert">{error}</p>}
              {loading && <p className="message">Loading contacts...</p>}
              {!loading && !error && visible.length === 0 && (
                <p className="message">No contacts found.</p>
              )}
              <section className="grid">
                {visible.map((c) => <ContactCard key={c.id} contact={c} onView={setSelected} />)}
              </section>
            </>
          )}
        </main>
      </div>

      {selected && (
        <Modal title="Profile" onClose={() => setSelected(null)}>
          <div className="profile">
            <Avatar name={selected.name} photo={selected.photo} />
            <h3>{selected.name}</h3>
            <p><MapPin size={14} className="red" /> {selected.location}</p>
            <p><PhoneCall size={14} className="green" /> {selected.phone}</p>
            <button className="btn danger" onClick={() => handleDelete(selected)}>
              <Trash2 size={15} /> Delete
            </button>
          </div>
        </Modal>
      )}

      {adding && (
        <Modal title="Add Contact" onClose={() => setAdding(false)}>
          <AddContactForm onSave={handleAdd} />
        </Modal>
      )}
    </div>
  )
}
