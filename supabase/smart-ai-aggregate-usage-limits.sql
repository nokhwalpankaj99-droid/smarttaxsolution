-- Separate aggregate counters for the public Smart Tax AI endpoint. No chat text or personal data.
create table public.sts_ai_usage (
  month_start date primary key,
  request_count integer not null check (request_count >= 0),
  day_start date not null,
  day_count integer not null check (day_count >= 0)
);
alter table public.sts_ai_usage enable row level security;
revoke all on public.sts_ai_usage from public, anon, authenticated;
grant select, insert, update on public.sts_ai_usage to service_role;

create function public.sts_ai_reserve_request(p_month_limit integer, p_day_limit integer)
returns boolean
language plpgsql
security invoker
set search_path = ''
as $$
declare
  d date := (pg_catalog.now() at time zone 'Asia/Kolkata')::date;
  m date := pg_catalog.date_trunc('month', d::timestamp)::date;
  reserved boolean;
begin
  if p_month_limit is null or p_day_limit is null or p_month_limit not between 1 and 5000 or p_day_limit not between 1 and 200 then
    return false;
  end if;
  insert into public.sts_ai_usage as u (month_start, request_count, day_start, day_count)
  values (m, 1, d, 1)
  on conflict (month_start) do update
    set request_count = u.request_count + 1,
        day_count = case when u.day_start = d then u.day_count + 1 else 1 end,
        day_start = d
    where u.request_count < p_month_limit
      and (u.day_start <> d or u.day_count < p_day_limit)
  returning true into reserved;
  return coalesce(reserved, false);
end;
$$;
revoke all on function public.sts_ai_reserve_request(integer,integer) from public, anon, authenticated;
grant execute on function public.sts_ai_reserve_request(integer,integer) to service_role;
