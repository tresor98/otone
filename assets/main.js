/* ------------------------------------------------------------------
   Otone site script.
   >>> Edit these three values with your real contact details. <<<
------------------------------------------------------------------- */
const CONTACT = {
  whatsapp: "8613123882252",         // international format, digits only
  whatsappDisplay: "+86 131 2388 2252",
  email: "info@tonehq.com",          // leave empty to hide the email row and button
  address: ""                        // leave empty to hide the office row
};

(function () {
  const offers = window.OTONE_OFFERS || [];
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fmt = (n) => n.toLocaleString("en-US");
  const waLink = (text) => `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`;

  /* Contact details */
  $$(".js-whatsapp").forEach((a) => {
    a.href = waLink("Hello Otone, I'd like to study in China.");
    a.target = "_blank"; a.rel = "noopener";
  });
  $$(".js-whatsapp-number").forEach((s) => { s.textContent = CONTACT.whatsappDisplay; });
  const mailLink = (subject, body = "") => `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ""}`;
  if (CONTACT.email) {
    $$(".js-email").forEach((a) => { a.href = mailLink("Study in China — enquiry"); });
    $$(".js-email-address").forEach((s) => { s.textContent = CONTACT.email; });
  } else {
    $$(".js-email").forEach((a) => a.remove());
  }
  if (CONTACT.address) $("#office-address").textContent = CONTACT.address;
  else $("#office-address").closest("li").remove();
  $("#year").textContent = new Date().getFullYear();

  /* Mobile menu */
  const toggle = $(".menu-toggle"), nav = $("#nav");
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", open);
  });
  $$("#nav a").forEach((a) => a.addEventListener("click", () => { nav.classList.remove("is-open"); toggle.setAttribute("aria-expanded", "false"); }));

  /* Hero facts */
  $("#fact-from").textContent = fmt(Math.min(...offers.map((o) => o.from)));

  /* Offers */
  const state = { level: "", intake: "", field: "", q: "", noCsca: false, sort: "code" };
  const grid = $("#offer-grid");
  const levelLabel = { Language: "Chinese language", Foundation: "Foundation", Diploma: "Diploma", Bachelor: "Bachelor", Master: "Master" };

  function headline(o) { return o.kind; }

  function programPreview(o) {
    const deg = o.programs.filter((p) => /Bachelor|Master|Diploma/.test(p.level) && p.items.length);
    const all = deg.flatMap((p) => p.items.map((i) => i.replace(/\s*\(.*?\)/, "")));
    const src = all.length ? all : o.programs.flatMap((p) => p.items);
    const shown = src.slice(0, 4);
    const more = src.length - shown.length;
    return `<strong>${deg.length ? "Programs" : "Courses"}:</strong> ${esc(shown.join(", "))}${more > 0 ? ` <span>+${more} more</span>` : ""}`;
  }

  /* Which program blocks belong to a level filter value */
  const levelRe = {
    Language: /Language|Non-degree|preparatory/i,
    Foundation: /Foundation|Non-degree|preparatory/i,
    Diploma: /Diploma/, Bachelor: /Bachelor/, Master: /Master/
  };
  /* Intake months for one program block: its own note if it names a month, else the offer's general intakes */
  const monthsOf = (text) => ["March", "September"].filter((m) => text.includes(m));
  function programIntakes(o, p) {
    const own = monthsOf(p.note || "");
    return own.length ? own : monthsOf(o.intakes);
  }
  function hasIntake(o, intake, level) {
    const blocks = level ? o.programs.filter((p) => levelRe[level].test(p.level)) : o.programs;
    const pool = blocks.length ? blocks : o.programs;
    return pool.some((p) => programIntakes(o, p).includes(intake));
  }
  const offerIntakes = (o) => ["March", "September"].filter((m) => hasIntake(o, m, ""));

  function matches(o) {
    if (state.level && !o.levels.includes(state.level)) return false;
    if (state.intake && !hasIntake(o, state.intake, state.level)) return false;
    if (state.field && !o.fields.includes(state.field)) return false;
    if (state.noCsca && o.csca) return false;
    if (state.q) {
      const hay = [o.city, o.province, o.kind, ...o.tags, ...o.programs.flatMap((p) => [p.level, ...p.items])].join(" ").toLowerCase();
      if (!state.q.toLowerCase().split(/\s+/).every((w) => hay.includes(w))) return false;
    }
    return true;
  }

  function card(o) {
    return `
      <article class="offer" data-accent="${o.fields[0]}">
        <div class="offer-top">
          <span class="offer-code">${o.code}</span>
          ${o.csca ? `<span class="badge badge-req">CSCA for bachelor</span>` : `<span class="badge badge-free">No CSCA</span>`}
        </div>
        <div class="offer-body">
          <h3>${esc(headline(o))}</h3>
          <p class="offer-place">${esc(o.city)}, ${esc(o.province)}</p>
          <p class="offer-intake">Intake: ${offerIntakes(o).join(" & ")}</p>
          <div class="levels">${o.levels.map((l) => `<span class="level">${levelLabel[l]}</span>`).join("")}</div>
          <p class="offer-programs">${programPreview(o)}</p>
        </div>
        <div class="offer-foot">
          <div class="price"><small>Tuition from</small><b>${fmt(o.from)}</b> <span>CNY / yr</span></div>
          <button class="link-btn" data-open="${o.code}">See details</button>
        </div>
      </article>`;
  }

  function render() {
    let list = offers.filter(matches);
    if (state.sort === "price") list = [...list].sort((a, b) => a.from - b.from);
    grid.innerHTML = list.length ? list.map(card).join("") :
      `<div class="empty">No offer matches these filters. Try fewer filters — or <a href="#contact">ask us</a>, we have more options than this list.</div>`;
    $("#results-line").textContent = `${list.length} of ${offers.length} offers`;
  }

  [["#f-level", "level"], ["#f-intake", "intake"]].forEach(([sel, key]) => {
    $$(`${sel} .chip`).forEach((b) => b.addEventListener("click", () => {
      $$(`${sel} .chip`).forEach((x) => x.classList.remove("is-on"));
      b.classList.add("is-on"); state[key] = b.dataset.v; render();
    }));
  });
  $("#f-field").addEventListener("change", (e) => { state.field = e.target.value; render(); });
  $("#f-sort").addEventListener("change", (e) => { state.sort = e.target.value; render(); });
  $("#f-csca").addEventListener("change", (e) => { state.noCsca = e.target.checked; render(); });
  $("#f-q").addEventListener("input", (e) => { state.q = e.target.value.trim(); render(); });
  render();

  /* Detail dialog */
  const dlg = $("#offer-dialog"), body = $("#dlg-body");
  const ul = (arr) => `<ul class="dlg-list">${arr.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`;

  function detail(o) {
    const progs = o.programs.map((p) => `
      <div class="prog-block">
        <h4>${esc(p.level)}</h4>
        ${p.note ? `<p class="prog-note">${esc(p.note)}</p>` : ""}
        ${p.items.length ? `<ul>${p.items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>` : ""}
      </div>`).join("");

    const feeRows = [
      `<tr class="sub"><th colspan="2">Tuition</th></tr>`,
      ...o.tuition.map(([k, v]) => `<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`),
      `<tr class="sub"><th colspan="2">Accommodation</th></tr>`,
      ...o.housing.map((h) => `<tr><td colspan="2" style="font-weight:400">${esc(h)}</td></tr>`),
      ...(o.otherFees.length ? [`<tr class="sub"><th colspan="2">Other fees</th></tr>`, ...o.otherFees.map(([k, v]) => `<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`)] : [])
    ].join("");

    const ask = `Hello Otone, I'm interested in offer ${o.code} (${o.kind}, ${o.city}). Can you tell me more?`;

    return `
      <div class="dlg-head">
        <div>
          <span class="offer-code">${o.code} · ${o.csca ? "CSCA required for bachelor" : "No CSCA"}</span>
          <h2 id="dlg-title">${esc(o.kind)}</h2>
          <p class="offer-place">${esc(o.city)}, ${esc(o.province)} · Intakes: ${esc(o.intakes)}</p>
        </div>
        <button class="dlg-close" data-close>Close</button>
      </div>
      <div class="dlg-content">
        <div class="dlg-tags">${o.tags.map((t) => `<span>${esc(t)}</span>`).join("")}</div>

        <section class="dlg-sec"><h3>Programs</h3>${progs}</section>

        <section class="dlg-sec">
          <h3>Fees (CNY)</h3>
          ${o.otonePrice ? `<p class="special">Special prices for Otone students.</p>` : ""}
          <table class="fee-table"><tbody>${feeRows}</tbody></table>
        </section>

        ${o.scholarships.length ? `<section class="dlg-sec"><h3>Scholarships</h3>${ul(o.scholarships)}</section>` : ""}

        <section class="dlg-sec dlg-two">
          <div><h3>Documents</h3>${ul(o.documents)}</div>
          <div>
            <h3>Eligibility</h3>${ul(o.eligibility)}
            <h3 style="margin-top:20px">Deadline</h3><p>${esc(o.deadline)}</p>
            ${o.interview ? `<p style="margin-top:8px;color:var(--ink-2);font-size:.92rem">Includes an interview with the university.</p>` : ""}
          </div>
        </section>

        <div class="dlg-actions">
          <a class="btn" href="${waLink(ask)}" target="_blank" rel="noopener">Ask about ${o.code} on WhatsApp</a>
          ${CONTACT.email ? `<a class="btn btn-ghost" href="${mailLink(`Offer ${o.code} — enquiry`, ask)}">Email us about ${o.code}</a>` : ""}
        </div>
      </div>`;
  }

  grid.addEventListener("click", (e) => {
    const b = e.target.closest("[data-open]");
    if (!b) return;
    const o = offers.find((x) => x.code === b.dataset.open);
    body.innerHTML = detail(o);
    dlg.showModal();
    body.scrollTop = 0; dlg.scrollTop = 0;
  });
  dlg.addEventListener("click", (e) => {
    if (e.target === dlg || e.target.closest("[data-close]")) dlg.close();
  });
})();
