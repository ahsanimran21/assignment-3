import { createClient } from '@supabase/supabase-js'
import { demoContacts } from '../data/contacts.js'

const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_ANON_KEY

// With no keys in .env the app stores contacts in the browser (localStorage)
export const isSupabaseConnected = Boolean(url && key)
const supabase = isSupabaseConnected ? createClient(url, key) : null

const STORAGE_KEY = 'contacts'

function readLocal() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? demoContacts
  } catch {
    return demoContacts
  }
}

function writeLocal(contacts) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(contacts))
}

export async function getContacts() {
  if (!supabase) return readLocal()
  const { data, error } = await supabase.from('contacts').select('*').order('id')
  if (error) throw error
  return data
}

export async function addContact(contact) {
  if (!supabase) {
    const saved = { ...contact, id: Date.now() }
    writeLocal([...readLocal(), saved])
    return saved
  }
  const { data, error } = await supabase.from('contacts').insert(contact).select().single()
  if (error) throw error
  return data
}

export async function deleteContact(id) {
  if (!supabase) {
    writeLocal(readLocal().filter((c) => c.id !== id))
    return
  }
  const { error } = await supabase.from('contacts').delete().eq('id', id)
  if (error) throw error
}
