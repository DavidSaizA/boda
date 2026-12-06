/**
 * Cálculos del panel, sin acceso a la red ni al DOM.
 * Pendiente = invitado sin respuesta.
 * Si tiene correo, se empareja solo por correo.
 * Si no tiene correo, se empareja por nombre.
 */
(function (root) {
  function norm(value) {
    return String(value || "").trim().toLowerCase();
  }

  function hasText(value) {
    return String(value || "").trim().length > 0;
  }

  function csvCell(value) {
    var s = String(value == null ? "" : value);
    if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
    if (/[";\n\r]/.test(s)) s = '"' + s.replace(/"/g, '""') + '"';
    return s;
  }

  function summarize(rsvps, invitados) {
    var list = Array.isArray(rsvps) ? rsvps.slice() : [];
    var guests = Array.isArray(invitados) ? invitados.slice() : [];
    var chronological = list.slice().sort(function (a, b) {
      return String(a.created_at || "").localeCompare(String(b.created_at || ""));
    });
    var byEmail = new Map();
    var byName = new Map();
    chronological.forEach(function (row) {
      var email = norm(row.email);
      var name = norm(row.nombre);
      if (email) byEmail.set(email, row);
      if (name) byName.set(name, row);
    });

    var decorated = guests.map(function (inv) {
      var email = norm(inv.email);
      var match = null;
      if (email && byEmail.has(email)) match = byEmail.get(email);
      else if (!email) match = byName.get(norm(inv.nombre)) || null;
      var estado = "pending";
      if (match) estado = match.asistira === true ? "yes" : "no";
      return { invitado: inv, estado: estado, match: match };
    });

    var yes = list.filter(function (row) { return row.asistira === true; });
    var no = list.filter(function (row) { return row.asistira !== true; });
    var total = yes.reduce(function (sum, row) {
      return sum + (Number(row.num_asistentes) || 0);
    }, 0);
    var plus = yes.reduce(function (sum, row) {
      return sum + Math.max(0, (Number(row.num_asistentes) || 0) - 1);
    }, 0);
    var pendingRows = decorated.filter(function (row) { return row.estado === "pending"; });
    var diet = yes.filter(function (row) {
      return hasText(row.restricciones) || hasText(row.alergias) || hasText(row.necesidades);
    });

    return {
      confirmaciones: yes.length,
      cancelaciones: no.length,
      total: total,
      plus: plus,
      pending: pendingRows.length,
      pendingRows: pendingRows,
      guests: decorated,
      diet: diet,
      rsvps: list.slice().sort(function (a, b) {
        return String(b.created_at || "").localeCompare(String(a.created_at || ""));
      })
    };
  }

  root.WeddingStats = {
    norm: norm,
    hasText: hasText,
    csvCell: csvCell,
    summarize: summarize
  };
})(typeof globalThis !== "undefined" ? globalThis : this);
