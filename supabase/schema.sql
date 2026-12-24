-- Supabase Dashboard > SQL Editor mein ye poora code ek dafa Run karein
create table public.contacts (
  id bigint generated always as identity primary key,
  name text not null,
  location text not null,
  phone text not null,
  photo text,
  created_at timestamptz not null default now()
);

alter table public.contacts enable row level security;

-- DEMO rules: login ke baghair koi bhi contacts dekh, add aur delete kar sakta hai.
-- Asli logon ka data rakhne se pehle login (Supabase Auth) lagayein aur ye rules badlein.
grant select, insert, delete on public.contacts to anon;
create policy "demo read" on public.contacts for select to anon using (true);
create policy "demo insert" on public.contacts for insert to anon with check (true);
create policy "demo delete" on public.contacts for delete to anon using (true);

insert into public.contacts (name, location, phone, photo) values
  ('Anna M. Hines', 'Burr Ridge/Illinois', '(+1)-555-1564-261', 'https://randomuser.me/api/portraits/women/44.jpg'),
  ('Candice F. Gilmore', 'Roselle/Illinois', '(+257)-755-5532-588', 'https://randomuser.me/api/portraits/women/68.jpg'),
  ('Vanessa R. Davis', 'Wann/Oklahoma', '(+1)-441-5558-183', 'https://randomuser.me/api/portraits/women/65.jpg'),
  ('Judith H. Fritsche', 'Sullivan/Kentucky', '(+57)-305-5579-759', 'https://randomuser.me/api/portraits/women/90.jpg'),
  ('Peter T. Smith', 'Yreka/California', '(+33)-655-5187-93', 'https://randomuser.me/api/portraits/men/32.jpg'),
  ('Emmanuel J. Delcid', 'Atlanta/Georgia', '(+30)-693-5553-637', 'https://randomuser.me/api/portraits/men/75.jpg'),
  ('William J. Cook', 'Rosenberg/Texas', '(+91)-855-5446-150', 'https://randomuser.me/api/portraits/men/46.jpg'),
  ('Martin R. Peters', 'Youngstown/Ohio', '(+61)-455-5943-13', 'https://randomuser.me/api/portraits/men/22.jpg');
