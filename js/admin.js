(function () {
  var SUPABASE_URL = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.49.1/dist/umd/supabase.js";
  var XLSX_URL = "https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js";
  var client = null;
  var snapshot = null;
  var xlsxPromise = null;

  function t(key) { return window.WeddingI18n.t(key); }

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var script = document.createElement("script");
      script.src = src;
      script.async = true;
      script.onload = function () { resolve(); };
      script.onerror = function () { reject(new Error("script")); };
      document.head.appendChild(script);
    });
  }

  function setStatus(message, bad) {
    var el = document.getElementById("admin-status");
    if (!el) return;
    el.hidden = !message;
    el.textContent = message || "";
    el.className = "status" + (bad ? " bad" : " ok");
  }

  function cell(text) {
    var td = document.createElement("td");
    td.textContent = text == null ? "" : String(text);
    return td;
  }

  function plusOf(row) {
    if (row.asistira !== true) return 0;
    return Math.max(0, (Number(row.num_asistentes) || 0) - 1);
  }

  function when(value) {
    if (!value) return "";
    var lang = window.WeddingI18n.getLang() === "ja" ? "ja-JP" : "es-ES";
    var date = new Date(value);
    if (!Number.isFinite(date.getTime())) return "";
    try {
      return date.toLocaleString(lang, { timeZone: "Asia/Tokyo", dateStyle: "medium", timeStyle: "short" });
    } catch (err) {
      return date.toISOString();
    }
  }

  function estadoLabel(estado) {
    if (estado === "yes") return t("statusYes");
    if (estado === "no") return t("statusNo");
    return t("statusPending");
  }

  function render() {
    if (!snapshot) return;
    document.getElementById("n-yes").textContent = String(snapshot.confirmaciones);
    document.getElementById("n-pending").textContent = String(snapshot.pending);
    document.getElementById("n-no").textContent = String(snapshot.cancelaciones);
    document.getElementById("n-total").textContent = String(snapshot.total);
    document.getElementById("n-plus").textContent = String(snapshot.plus);

    var diet = document.getElementById("diet-list");
    diet.replaceChildren();
    if (!snapshot.diet.length) {
      var emptyDiet = document.createElement("p");
      emptyDiet.textContent = t("dietEmpty");
      diet.appendChild(emptyDiet);
    } else {
      snapshot.diet.forEach(function (row) {
        var article = document.createElement("article");
        var title = document.createElement("h3");
        title.textContent = row.nombre || "";
        article.appendChild(title);
        [["colDiet", row.restricciones], ["colAllergy", row.alergias], ["colNeeds", row.necesidades]].forEach(function (pair) {
          if (!window.WeddingStats.hasText(pair[1])) return;
          var p = document.createElement("p");
          p.textContent = t(pair[0]) + ": " + String(pair[1]).trim();
          article.appendChild(p);
        });
        diet.appendChild(article);
      });
    }

    var rsvpsBody = document.getElementById("rsvp-body");
    rsvpsBody.replaceChildren();
    if (!snapshot.rsvps.length) {
      var tr = document.createElement("tr");
      var td = document.createElement("td");
      td.colSpan = 12;
      td.textContent = t("emptyRsvp");
      tr.appendChild(td);
      rsvpsBody.appendChild(tr);
    } else {
      snapshot.rsvps.forEach(function (row) {
        var tr = document.createElement("tr");
        [
          when(row.created_at),
          row.nombre,
          row.email,
          row.pais || "",
          row.asistira === true ? t("yesWord") : t("noWord"),
          row.num_asistentes,
          plusOf(row),
          row.restricciones || "",
          row.alergias || "",
          row.necesidades || "",
          row.mensaje || ""
        ].forEach(function (value) { tr.appendChild(cell(value)); });
        tr.appendChild(actionCell("rsvps", row.id));
        rsvpsBody.appendChild(tr);
      });
    }

    var guestBody = document.getElementById("guest-body");
    guestBody.replaceChildren();
    if (!snapshot.guests.length) {
      var emptyRow = document.createElement("tr");
      var emptyCell = document.createElement("td");
      emptyCell.colSpan = 5;
      emptyCell.textContent = t("guestEmpty");
      emptyRow.appendChild(emptyCell);
      guestBody.appendChild(emptyRow);
    } else {
      snapshot.guests.forEach(function (row) {
        var tr = document.createElement("tr");
        [row.invitado.nombre, row.invitado.email || "", row.invitado.notas || "", estadoLabel(row.estado)].forEach(function (value) {
          tr.appendChild(cell(value));
        });
        tr.appendChild(actionCell("invitados", row.invitado.id));
        guestBody.appendChild(tr);
      });
    }
  }

  function actionCell(table, id) {
    var td = document.createElement("td");
    var button = document.createElement("button");
    button.type = "button";
    button.className = "linkish";
    button.textContent = t("delete");
    button.setAttribute("data-del", table);
    button.setAttribute("data-id", id);
    td.appendChild(button);
    return td;
  }

  function pendingMatrix() {
    return snapshot.pendingRows.map(function (row) {
      return [row.invitado.nombre || "", row.invitado.email || "", row.invitado.notas || ""];
    });
  }

  function rsvpMatrix() {
    return snapshot.rsvps.map(function (row) {
      return [
        when(row.created_at),
        row.nombre || "",
        row.email || "",
        row.pais || "",
        row.asistira === true ? t("yesWord") : t("noWord"),
        row.num_asistentes,
        plusOf(row),
        row.restricciones || "",
        row.alergias || "",
        row.necesidades || "",
        row.mensaje || ""
      ];
    });
  }

  function guestMatrix() {
    return snapshot.guests.map(function (row) {
      return [row.invitado.nombre || "", row.invitado.email || "", row.invitado.notas || "", estadoLabel(row.estado)];
    });
  }

  function headers(keys) {
    return keys.map(function (key) { return t(key); });
  }

  function toCsv(sections) {
    var lines = [];
    sections.forEach(function (section, index) {
      if (index) lines.push("");
      if (section.title) lines.push(window.WeddingStats.csvCell(section.title));
      lines.push(section.headers.map(window.WeddingStats.csvCell).join(";"));
      section.rows.forEach(function (row) {
        lines.push(row.map(window.WeddingStats.csvCell).join(";"));
      });
    });
    return "\uFEFF" + lines.join("\r\n");
  }

  function downloadBlob(blob, filename) {
    var link = document.createElement("a");
    var url = URL.createObjectURL(blob);
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
  }

  function loadXlsx() {
    if (window.XLSX) return Promise.resolve(window.XLSX);
    if (!xlsxPromise) {
      xlsxPromise = loadScript(XLSX_URL).then(function () {
        if (!window.XLSX) throw new Error("xlsx");
        return window.XLSX;
      }).catch(function (err) {
        xlsxPromise = null;
        throw err;
      });
    }
    return xlsxPromise;
  }

  function exportSheets(filename, sections) {
    loadXlsx().then(function (XLSX) {
      var book = XLSX.utils.book_new();
      sections.forEach(function (section) {
        var data = [section.headers].concat(section.rows);
        var sheet = XLSX.utils.aoa_to_sheet(data);
        XLSX.utils.book_append_sheet(book, sheet, section.sheet);
      });
      XLSX.writeFile(book, filename + ".xlsx");
    }).catch(function () {
      var blob = new Blob([toCsv(sections)], { type: "text/csv;charset=utf-8" });
      downloadBlob(blob, filename + ".csv");
    });
  }

  function copyPending() {
    var box = document.getElementById("copy-fallback");
    if (!snapshot.pendingRows.length) {
      setStatus(t("copyEmpty"), true);
      return;
    }
    var lines = [t("copyHeader"), t("remindLine1"), t("remindLine2"), ""];
    snapshot.pendingRows.forEach(function (row) {
      lines.push((row.invitado.nombre || "") + "\t" + (row.invitado.email || ""));
    });
    var text = lines.join("\n");
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        box.hidden = true;
        setStatus(t("copied"), false);
      }).catch(function () {
        showManualCopy(box, text);
      });
    } else {
      showManualCopy(box, text);
    }
  }

  function showManualCopy(box, text) {
    box.hidden = false;
    box.value = text;
    box.focus();
    box.select();
    setStatus(t("copyFail"), true);
  }

  async function refreshData() {
    setStatus(t("loading"), false);
    var rsvpResult = await client.from("rsvps").select("id, created_at, nombre, email, pais, num_asistentes, restricciones, alergias, necesidades, asistira, mensaje");
    var guestResult = await client.from("invitados").select("id, created_at, nombre, email, notas");
    if (rsvpResult.error || guestResult.error) {
      setStatus(t("loadError"), true);
      return;
    }
    snapshot = window.WeddingStats.summarize(rsvpResult.data || [], guestResult.data || []);
    render();
    setStatus("", false);
  }

  async function removeRow(table, id) {
    if (!window.confirm(t("confirmDelete"))) return;
    var result = await client.from(table).delete().eq("id", id);
    if (result.error) {
      setStatus(t("deleteError"), true);
      return;
    }
    await refreshData();
  }

  async function addGuest(event) {
    event.preventDefault();
    var form = event.currentTarget;
    var name = form.nombre.value.trim();
    var email = form.email.value.trim();
    var notes = form.notas.value.trim();
    if (name.length < 2) {
      setStatus(t("guestError"), true);
      return;
    }
    var result = await client.from("invitados").insert({
      nombre: name.slice(0, 160),
      email: email ? email.slice(0, 200) : null,
      notas: notes ? notes.slice(0, 300) : null
    }, { returning: "minimal" });
    if (result.error) {
      var duplicate = result.error.code === "23505" || /duplicate/i.test(result.error.message || "");
      setStatus(t(duplicate ? "dupEmail" : "guestError"), true);
      return;
    }
    form.reset();
    setStatus(t("savedGuest"), false);
    await refreshData();
  }

  async function enter(session) {
    var user = session && session.user;
    if (!user) return;
    var admin = await client.from("admins").select("user_id").eq("user_id", user.id).maybeSingle();
    if (admin.error || !admin.data) {
      await client.auth.signOut();
      setStatus(t("notAdmin"), true);
      return;
    }
    document.getElementById("view-login").hidden = true;
    document.getElementById("view-app").hidden = false;
    document.getElementById("who").textContent = user.email || "";
    await refreshData();
  }

  document.addEventListener("wedding:lang", function () {
    render();
  });

  window.WeddingI18n.init();

  if (!window.weddingIsConfigured()) return;

  document.getElementById("setup-note").hidden = true;
  document.getElementById("login-form").hidden = false;

  loadScript(SUPABASE_URL).then(function () {
    var cfg = window.WEDDING_CONFIG;
    client = window.supabase.createClient(cfg.supabaseUrl, cfg.supabaseAnonKey);
    return client.auth.getSession();
  }).then(function (result) {
    if (result && result.data && result.data.session) return enter(result.data.session);
  }).catch(function () {
    setStatus(t("loadError"), true);
  });

  document.getElementById("login-form").addEventListener("submit", function (event) {
    event.preventDefault();
    var email = event.currentTarget.email.value.trim();
    var password = event.currentTarget.password.value;
    if (!client) {
      setStatus(t("loadError"), true);
      return;
    }
    setStatus(t("loading"), false);
    client.auth.signInWithPassword({ email: email, password: password }).then(function (result) {
      if (result.error || !result.data || !result.data.session) {
        setStatus(t("loginError"), true);
        return;
      }
      event.currentTarget.password.value = "";
      return enter(result.data.session);
    }).catch(function () {
      setStatus(t("loginError"), true);
    });
  });

  document.getElementById("logout").addEventListener("click", function () {
    client.auth.signOut().finally(function () {
      snapshot = null;
      document.getElementById("view-app").hidden = true;
      document.getElementById("view-login").hidden = false;
      setStatus("", false);
    });
  });

  document.getElementById("refresh").addEventListener("click", function () { refreshData(); });
  document.getElementById("copy-pending").addEventListener("click", copyPending);
  document.getElementById("export-pending").addEventListener("click", function () {
    if (!snapshot.pendingRows.length) {
      setStatus(t("copyEmpty"), true);
      return;
    }
    exportSheets("pendientes-david-nana", [{
      sheet: t("exportSheetGuests").slice(0, 31),
      title: t("copyHeader"),
      headers: headers(["colName", "colEmail", "colNotes"]),
      rows: pendingMatrix()
    }]);
  });
  document.getElementById("export-all").addEventListener("click", function () {
    exportSheets("confirmaciones-david-nana", [
      {
        sheet: t("exportSheetRsvp").slice(0, 31),
        title: t("rsvpTableTitle"),
        headers: headers(["colDate", "colName", "colEmail", "colCountry", "colAttend", "colCount", "colPlus", "colDiet", "colAllergy", "colNeeds", "colMessage"]),
        rows: rsvpMatrix()
      },
      {
        sheet: t("exportSheetGuests").slice(0, 31),
        title: t("guestTitle"),
        headers: headers(["colName", "colEmail", "colNotes", "colStatus"]),
        rows: guestMatrix()
      }
    ]);
  });
  document.getElementById("guest-form").addEventListener("submit", addGuest);
  document.getElementById("rsvp-table").addEventListener("click", function (event) {
    var button = event.target.closest("[data-del]");
    if (!button) return;
    removeRow(button.getAttribute("data-del"), button.getAttribute("data-id"));
  });
  document.getElementById("guest-table").addEventListener("click", function (event) {
    var button = event.target.closest("[data-del]");
    if (!button) return;
    removeRow(button.getAttribute("data-del"), button.getAttribute("data-id"));
  });
})();
