-- ───────────────────────────────────────────────────────────────────────────
-- Ajuste de seguridad · Armería Parabellum
-- Pegar en Supabase → SQL Editor → Run. Se puede ejecutar más de una vez.
--
-- La función que descuenta stock la usa solo el trigger de pedidos (al pagar).
-- Nadie de afuera debería poder llamarla directo por la API.
-- ───────────────────────────────────────────────────────────────────────────
revoke execute on function public.pedidos_descontar_stock() from public, anon, authenticated;
