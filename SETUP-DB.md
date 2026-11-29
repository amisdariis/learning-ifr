# Sauvegarde en ligne (Supabase)

1. Crée un projet gratuit sur https://supabase.com (région Europe).
2. **SQL Editor** → nouvelle requête → colle et exécute :

```sql
create table public.progress (
  user_id uuid primary key references auth.users on delete cascade default auth.uid(),
  data jsonb not null,
  updated_at timestamptz not null default now()
);
alter table public.progress enable row level security;
create policy "chacun sa ligne" on public.progress
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
grant select, insert, update on public.progress to authenticated;
```

3. **Project Settings → API** : note l'URL du projet et la clé publique (« publishable » ou « anon »).
   Ne jamais utiliser la clé « secret » / « service_role ».
4. Renseigne-les dans `sync.js` (`const CONF={url:'…',key:'…'}`).
5. Dans l'app : Accueil → Compte → Créer un compte, puis confirme l'e-mail.
6. Optionnel, une fois ton compte créé : **Authentication → Sign In / Providers** → désactive « Allow new users to sign up ».
