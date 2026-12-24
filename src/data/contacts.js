// Demo contacts: used until Supabase is connected
const photo = (path) => `https://randomuser.me/api/portraits/${path}.jpg`

export const demoContacts = [
  { id: 1, name: 'Anna M. Hines', location: 'Burr Ridge/Illinois', phone: '(+1)-555-1564-261', photo: photo('women/44') },
  { id: 2, name: 'Candice F. Gilmore', location: 'Roselle/Illinois', phone: '(+257)-755-5532-588', photo: photo('women/68') },
  { id: 3, name: 'Vanessa R. Davis', location: 'Wann/Oklahoma', phone: '(+1)-441-5558-183', photo: photo('women/65') },
  { id: 4, name: 'Judith H. Fritsche', location: 'Sullivan/Kentucky', phone: '(+57)-305-5579-759', photo: photo('women/90') },
  { id: 5, name: 'Peter T. Smith', location: 'Yreka/California', phone: '(+33)-655-5187-93', photo: photo('men/32') },
  { id: 6, name: 'Emmanuel J. Delcid', location: 'Atlanta/Georgia', phone: '(+30)-693-5553-637', photo: photo('men/75') },
  { id: 7, name: 'William J. Cook', location: 'Rosenberg/Texas', phone: '(+91)-855-5446-150', photo: photo('men/46') },
  { id: 8, name: 'Martin R. Peters', location: 'Youngstown/Ohio', phone: '(+61)-455-5943-13', photo: photo('men/22') },
]
