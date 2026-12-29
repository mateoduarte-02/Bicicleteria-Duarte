/* ============================================================
   CONEXIÓN DE redes.html CON SUPABASE
   Se completa una sola vez. Este archivo va al lado de redes.html
   y no hace falta tocarlo cuando se actualiza la página.

   anonKey: está en Supabase > Project Settings > API Keys.
   Es la misma clave PÚBLICA (anon o publishable) que ya usan las
   otras páginas de El Coya. Nunca pongas acá la "service_role"
   ni una que empiece con "sb_secret_".
   ============================================================ */
window.REDES_CONFIG = {
  url: "https://dgjlaftklsxxveklxidx.supabase.co",
  anonKey: ""
};
