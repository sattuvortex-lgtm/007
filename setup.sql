-- Run once in Supabase SQL Editor. Create the owner account first in Authentication > Users.
create table if not exists public.products (
 id uuid primary key default gen_random_uuid(),
 name text not null,
 price numeric(10,2) not null default 0,
 category text not null check(category in ('photo','wedding','magazine','anime','poster','custom')),
 description text default '',
 image_url text not null,
 active boolean not null default true,
 owner_id uuid not null references auth.users(id),
 created_at timestamptz not null default now()
);
alter table public.products enable row level security;
drop policy if exists "Public read active catalogue" on public.products;
create policy "Public read active catalogue" on public.products for select using(active=true);
drop policy if exists "Owner insert catalogue" on public.products;
create policy "Owner insert catalogue" on public.products for insert to authenticated
with check(auth.uid()=owner_id and (select email from auth.users where id=auth.uid())='sattuvortex@gmail.com');
drop policy if exists "Owner update catalogue" on public.products;
create policy "Owner update catalogue" on public.products for update to authenticated
using(auth.uid()=owner_id and (select email from auth.users where id=auth.uid())='sattuvortex@gmail.com')
with check(auth.uid()=owner_id and (select email from auth.users where id=auth.uid())='sattuvortex@gmail.com');
drop policy if exists "Owner delete catalogue" on public.products;
create policy "Owner delete catalogue" on public.products for delete to authenticated
using(auth.uid()=owner_id and (select email from auth.users where id=auth.uid())='sattuvortex@gmail.com');

insert into storage.buckets(id,name,public) values('product-photos','product-photos',true)
on conflict(id) do update set public=true;
drop policy if exists "Public view product photos" on storage.objects;
create policy "Public view product photos" on storage.objects for select using(bucket_id='product-photos');
drop policy if exists "Owner upload product photos" on storage.objects;
create policy "Owner upload product photos" on storage.objects for insert to authenticated
with check(bucket_id='product-photos' and (select email from auth.users where id=auth.uid())='sattuvortex@gmail.com' and (storage.foldername(name))[1]=auth.uid()::text);
drop policy if exists "Owner delete product photos" on storage.objects;
create policy "Owner delete product photos" on storage.objects for delete to authenticated
using(bucket_id='product-photos' and (select email from auth.users where id=auth.uid())='sattuvortex@gmail.com');
