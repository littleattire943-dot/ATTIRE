-- Phase 3. Run once in Supabase > SQL Editor, after schema.sql and phase2.sql.

create index if not exists orders_phone_idx on public.orders (phone, created_at desc);
create index if not exists orders_created_idx on public.orders (created_at desc);

-- Checkout. Prices, delivery charge and stock come from the database, never from the browser.
create function public.place_order(
  p_name text, p_phone text, p_email text, p_address text, p_city text, p_notes text, p_items jsonb
) returns bigint language plpgsql security definer set search_path = '' as $$
declare
  v_phone text := regexp_replace(coalesce(p_phone,''), '\D', '', 'g');
  v_item record; v_product public.products%rowtype;
  v_order uuid; v_number bigint; v_subtotal bigint := 0; v_shipping int; v_free int; v_has_sizes boolean;
begin
  if v_phone like '92%' then v_phone := '0' || substr(v_phone, 3); end if;
  if v_phone !~ '^03[0-9]{9}$' then raise exception 'Enter a mobile number like 03001234567.'; end if;
  if char_length(trim(coalesce(p_name,''))) not between 2 and 80 then raise exception 'Enter your full name.'; end if;
  if char_length(trim(coalesce(p_address,''))) not between 10 and 300 then raise exception 'Enter your complete address.'; end if;
  if char_length(trim(coalesce(p_city,''))) not between 2 and 60 then raise exception 'Enter your city.'; end if;
  if char_length(coalesce(p_notes,'')) > 300 or char_length(coalesce(p_email,'')) > 120 then raise exception 'Some text is too long.'; end if;
  if p_items is null or jsonb_typeof(p_items) <> 'array' then raise exception 'Your cart is empty.'; end if;
  if jsonb_array_length(p_items) not between 1 and 20 then raise exception 'An order can have 1 to 20 different items.'; end if;

  -- Spam limits. The lock stops several orders slipping past the count at once.
  perform pg_advisory_xact_lock(7001);
  if (select count(*) from public.orders where phone = v_phone and created_at > now() - interval '1 hour') >= 3
    then raise exception 'You placed several orders recently. Please contact us on WhatsApp.'; end if;
  if (select count(*) from public.orders where created_at > now() - interval '10 minutes') >= 30
    then raise exception 'We are very busy. Please try again in a few minutes.'; end if;

  insert into public.orders (customer_name, phone, email, address, city, notes, subtotal, total)
  values (trim(p_name), v_phone, nullif(trim(coalesce(p_email,'')),''), trim(p_address), trim(p_city),
          nullif(trim(coalesce(p_notes,'')),''), 0, 0)
  returning id, order_number into v_order, v_number;

  for v_item in
    select (e->>'productId')::uuid as product_id, coalesce(e->>'size','') as size, sum((e->>'quantity')::int)::int as quantity
    from jsonb_array_elements(p_items) e group by 1, 2 order by 1, 2
  loop
    if v_item.quantity is null or v_item.quantity not between 1 and 10
      then raise exception 'You can order 1 to 10 of each item.'; end if;
    select * into v_product from public.products where id = v_item.product_id and is_active for update;
    if not found then raise exception 'An item in your cart is no longer available.'; end if;

    select exists (select 1 from public.product_variants where product_id = v_product.id) into v_has_sizes;
    if v_has_sizes then
      update public.product_variants set stock = stock - v_item.quantity
        where product_id = v_product.id and size = v_item.size and stock >= v_item.quantity;
      if not found then raise exception 'Not enough stock for % (%).', v_product.name, v_item.size; end if;
    elsif v_product.stock < v_item.quantity then
      raise exception 'Not enough stock for %.', v_product.name;
    end if;
    update public.products set stock = greatest(stock - v_item.quantity, 0) where id = v_product.id;

    insert into public.order_items (order_id, product_id, product_name, size, unit_price, quantity)
    values (v_order, v_product.id, v_product.name, case when v_has_sizes then v_item.size end, v_product.price, v_item.quantity);
    v_subtotal := v_subtotal + v_product.price::bigint * v_item.quantity;
  end loop;

  select shipping_fee, free_shipping_threshold into v_shipping, v_free from public.settings where id = 1;
  if v_free is not null and v_subtotal >= v_free then v_shipping := 0; end if;
  update public.orders set subtotal = v_subtotal, shipping = v_shipping, total = v_subtotal + v_shipping where id = v_order;
  return v_number;
end $$;

-- Cancelling an order returns its stock. Re-opening it takes the stock again.
create function public.restock_on_status() returns trigger
language plpgsql security definer set search_path = '' as $$
declare v_item record; v_sign int;
begin
  if (old.status = 'cancelled') = (new.status = 'cancelled') then return new; end if;
  v_sign := case when new.status = 'cancelled' then 1 else -1 end;
  for v_item in select * from public.order_items where order_id = new.id order by product_id, size loop
    update public.products set stock = stock + v_sign * v_item.quantity where id = v_item.product_id;
    update public.product_variants set stock = stock + v_sign * v_item.quantity
      where product_id = v_item.product_id and size = v_item.size;
  end loop;
  return new;
end $$;

create trigger orders_restock after update of status on public.orders
for each row execute function public.restock_on_status();

-- Tracking needs BOTH the order number and the phone. No address is returned.
create function public.track_order(p_number bigint, p_phone text) returns jsonb
language sql stable security definer set search_path = '' as $$
  select jsonb_build_object('status', o.status, 'total', o.total, 'date', o.created_at,
    'items', (select coalesce(jsonb_agg(jsonb_build_object('name', i.product_name, 'size', i.size, 'quantity', i.quantity)), '[]'::jsonb)
              from public.order_items i where i.order_id = o.id))
  from public.orders o
  where o.order_number = p_number
    and o.phone = regexp_replace(regexp_replace(p_phone, '\D', '', 'g'), '^92', '0');
$$;

create function public.sales_total() returns bigint
language sql stable security invoker set search_path = '' as $$
  select coalesce(sum(total), 0)::bigint from public.orders where status <> 'cancelled';
$$;

revoke execute on function public.sales_total() from public;
grant execute on function public.place_order(text,text,text,text,text,text,jsonb) to anon, authenticated;
grant execute on function public.track_order(bigint,text) to anon, authenticated;
grant execute on function public.sales_total() to authenticated;
