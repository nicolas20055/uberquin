-- Tabla para almacenar los pedidos de viajes
create table if not exists public.rides (
  id uuid primary key default gen_random_uuid(),
  created_at timestamp with time zone default now(),
  
  -- DATOS DEL USUARIO QUE PIDE (desde WhatsApp)
  user_phone text not null,
  user_name text not null,
  pickup_location text not null,
  destination text not null,
  passenger_count integer default 1,
  
  -- ESTADO DEL PEDIDO
  status text not null default 'pending' check (status in ('pending', 'accepted', 'in_progress', 'completed', 'cancelled')),
  
  -- DATOS DEL CONDUCTOR (cuando acepta desde Telegram)
  driver_telegram_id text,
  driver_name text,
  accepted_at timestamp with time zone,
  
  -- INFORMACIÓN ADICIONAL
  notes text,
  estimated_price decimal(10,2)
);

-- Índices para búsquedas rápidas
create index if not exists rides_status_idx on public.rides(status);
create index if not exists rides_created_at_idx on public.rides(created_at desc);
create index if not exists rides_driver_telegram_id_idx on public.rides(driver_telegram_id);

-- RLS: Todos pueden leer y crear pedidos (sistema público)
alter table public.rides enable row level security;

create policy "Anyone can view rides"
  on public.rides for select
  using (true);

create policy "Anyone can create rides"
  on public.rides for insert
  with check (true);

create policy "Anyone can update rides"
  on public.rides for update
  using (true);
