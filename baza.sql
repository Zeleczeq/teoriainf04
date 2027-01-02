-- Uruchom raz w Neonie: SQL Editor -> wklej -> Run
create table if not exists postep (
  osoba text primary key,
  dane  jsonb not null
);
