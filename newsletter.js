/* Newsletter-Formulare: sendet erst beim Absenden, ohne Cookies, und zeigt die Antwort auf dieser Seite.
   Ohne JavaScript öffnet das Anmeldeformular stattdessen die Antwortseite des Skripts. */
(function () {
  "use strict";
  var form = document.querySelector("form.newsletter");
  if (!form || !window.fetch || !window.URLSearchParams) return;
  var meldung = document.createElement("p");
  meldung.className = "nl-meldung";
  meldung.setAttribute("role", "alert");
  form.appendChild(meldung);
  var knopf = form.querySelector("button");
  var token = form.elements.t;
  if (token) {
    token.value = (location.hash.match(/^#t=([0-9a-f]{64})$/) || [])[1] || "";
    if (!token.value) { zeige("Link nicht vollständig", "Bitte öffnen Sie den Link noch einmal direkt aus der E-Mail."); return; }
    knopf.hidden = false;
  }
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    meldung.textContent = "";
    knopf.disabled = true;
    var daten = new URLSearchParams(new FormData(form));
    daten.set("antwort", "json");
    fetch(form.action, { method: "POST", body: daten, credentials: "omit", referrerPolicy: "no-referrer" })
      .then(function (r) { if (!r.ok) throw new Error(); return r.json(); })
      .then(function (a) {
        if (a.nochmal) { meldung.textContent = a.text; knopf.disabled = false; return; }
        zeige(a.titel, a.text);
      })
      .catch(function () {
        meldung.textContent = "Das hat gerade nicht geklappt. Bitte versuchen Sie es noch einmal.";
        knopf.disabled = false;
      });
  });
  function zeige(titel, text) {
    if (token) {                                  // eigene Seite: Überschrift und Text tauschen
      var h1 = document.querySelector("h1");
      h1.textContent = titel;
      h1.nextElementSibling.textContent = text;
      h1.tabIndex = -1;
      form.remove();
      h1.focus();
      return;
    }
    var kasten = document.createElement("div");
    kasten.className = "newsletter";
    kasten.id = form.id;
    kasten.tabIndex = -1;
    var h = document.createElement("h3");
    h.textContent = titel;
    kasten.appendChild(h);
    text.split("\n").forEach(function (z) { var p = document.createElement("p"); p.textContent = z; kasten.appendChild(p); });
    form.replaceWith(kasten);
    kasten.focus();
  }
})();
