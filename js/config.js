/**
 * ============================================================
 *  CONFIGURACIÓN PÚBLICA — David & Nana
 *  Este es el ÚNICO archivo que hay que editar para activar
 *  las confirmaciones. Los pasos están en SETUP.md.
 * ============================================================
 *
 *  supabaseUrl y supabaseAnonKey son datos públicos.
 *  Pega la clave "anon" / "public" de Supabase.
 *  NUNCA pongas aquí la clave service_role ni una contraseña.
 *
 *  Mientras uno de los dos esté vacío, la web sigue funcionando
 *  y el formulario explica que la confirmación aún no está activa.
 *
 *  rsvpDeadline
 *    Fecha límite de confirmación, un solo valor para toda la web
 *    (aviso, formulario y preguntas frecuentes).
 *    La invitación impresa dice 31 de julio de 2027.
 *    Formato AAAA-MM-DD. El día termina a las 23:59 en Japón.
 *
 *  reminderDates
 *    Fechas en las que se puede recordar a quien no ha respondido:
 *    15 de junio de 2027 y 13 de julio de 2027.
 *    La web NO envía correos. Solo muestra las fechas y, en el
 *    panel de administración, deja copiar o exportar la lista.
 *
 *  ceremonyAt
 *    Inicio de la ceremonia: 28 de noviembre de 2027, 11:30,
 *    hora de Japón (JST, UTC+9, sin horario de verano).
 *    El contador lee este valor.
 */
window.WEDDING_CONFIG = {
  supabaseUrl: "",
  supabaseAnonKey: "",
  rsvpDeadline: "2027-07-31",
  reminderDates: ["2027-06-15", "2027-07-13"],
  ceremonyAt: "2027-11-28T11:30:00+09:00"
};

window.weddingIsConfigured = function weddingIsConfigured() {
  var cfg = window.WEDDING_CONFIG || {};
  var url = String(cfg.supabaseUrl || "").trim();
  var key = String(cfg.supabaseAnonKey || "").trim();
  if (!url || !key) return false;
  if (/placeholder|pon_aqui|your-project|xxxxx|example/i.test(url)) return false;
  if (/placeholder|pon_aqui|service_role/i.test(key)) return false;
  try {
    return new URL(url).protocol === "https:" && key.length > 20;
  } catch (err) {
    return false;
  }
};
