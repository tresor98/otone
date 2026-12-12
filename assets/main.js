/* ------------------------------------------------------------------
   Otone site script.
   >>> Edit these values with your real contact details. <<<
------------------------------------------------------------------- */
const CONTACT = {
  whatsapp: "8613123882252",         // international format, digits only
  whatsappDisplay: "+86 131 2388 2252",
  email: "laarnauld@gmail.com",          // leave empty to hide the email block and buttons
  address: ""                        // leave empty to hide the office row
};

(function () {
  const offers = window.OTONE_OFFERS || [];
  const UI = window.OTONE_UI || { en: {} };
  const DATA = window.OTONE_DATA_I18N || {};
  const LANGS = ["en", "fr", "es"];
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- Language ---------- */
  function initialLang() {
    const fromUrl = new URLSearchParams(location.search).get("lang");
    if (LANGS.includes(fromUrl)) return fromUrl;
    try { const saved = localStorage.getItem("otone-lang"); if (LANGS.includes(saved)) return saved; } catch (e) {}
    const nav = (navigator.language || "en").slice(0, 2).toLowerCase();
    return LANGS.includes(nav) ? nav : "en";
  }
  let lang = initialLang();

  /* UI string, with {placeholders} */
  const t = (key, vars = {}) => {
    const s = (UI[lang] && UI[lang][key]) ?? UI.en[key] ?? key;
    return s.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? "");
  };
  /* Number style: 10,000 → 10 000 (fr) / 10.000 (es) */
  const localNum = (s) => lang === "fr" ? s.replace(/(\d),(?=\d{3}\b)/g, "$1 ")
                        : lang === "es" ? s.replace(/(\d),(?=\d{3}\b)/g, "$1.") : s;
  const fmt = (n) => localNum(n.toLocaleString("en-US"));
  /* Simple fee strings like "10,000 / year or 5,000 / semester" are translated word by word */
  const FEE_WORDS = {
    fr: { year: "an", semester: "semestre", month: "mois", or: "ou", About: "Environ", about: "environ" },
    es: { year: "año", semester: "semestre", month: "mes", or: "o", About: "Aprox.", about: "aprox." }
  };
  const FEE_RE = /^(About )?[\d,.\s–\-\/+()]*(?:\/ (?:year|semester|month)|or|[\d,.\s–\-\/+()])*$/;
  function d(s) {
    if (!s || lang === "en") return s;
    const dict = DATA[lang] || {};
    if (dict[s]) return localNum(dict[s]);
    if (FEE_RE.test(s)) return localNum(s.replace(/\b(year|semester|month|or|About|about)\b/g, (w) => FEE_WORDS[lang][w]));
    return localNum(s);
  }

  function applyStatic() {
    document.documentElement.lang = lang;
    $$("[data-i18n]").forEach((el) => {
      if (el.dataset.en === undefined) el.dataset.en = el.innerHTML;
      el.innerHTML = lang === "en" ? el.dataset.en : (UI[lang][el.dataset.i18n] ?? el.dataset.en);
    });
    $$("[data-i18n-alt]").forEach((el) => {
      if (el.dataset.enAlt === undefined) el.dataset.enAlt = el.alt;
      el.alt = lang === "en" ? el.dataset.enAlt : (UI[lang][el.dataset.i18nAlt] ?? el.dataset.enAlt);
    });
    $$("[data-i18n-ph]").forEach((el) => {
      if (el.dataset.enPh === undefined) el.dataset.enPh = el.placeholder;
      el.placeholder = lang === "en" ? el.dataset.enPh : (UI[lang][el.dataset.i18nPh] ?? el.dataset.enPh);
    });
    document.title = t("meta.title");
    const md = $('meta[name="description"]'); if (md) md.content = t("meta.desc");
    $$(".lang-switch button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    $("#fact-from").textContent = fmt(Math.min(...offers.map((o) => o.from)));
    $$('a[href^="privacy.html"]').forEach((a) => { a.setAttribute("href", `privacy.html?lang=${lang}`); });
    updateContactLinks();
  }

  function setLang(next) {
    if (!LANGS.includes(next) || next === lang) return;
    lang = next;
    try { localStorage.setItem("otone-lang", lang); } catch (e) {}
    const url = new URL(location.href); url.searchParams.set("lang", lang);
    history.replaceState(null, "", url);
    applyStatic(); render();
    if (dlg.open && openCode) showOffer(openCode);
  }

  $$(".lang-switch").forEach((box) => {
    box.innerHTML = LANGS.map((l) => `<button type="button" data-lang="${l}" lang="${l}" aria-label="${{ en: "English", fr: "Français", es: "Español" }[l]}">${l.toUpperCase()}</button>`).join("");
    box.addEventListener("click", (e) => { const b = e.target.closest("[data-lang]"); if (b) setLang(b.dataset.lang); });
  });

  /* ---------- Contact links ---------- */
  const waLink = (text) => `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`;
  const mailLink = (subject, body = "") => `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ""}`;
  function updateContactLinks() {
    $$(".js-whatsapp").forEach((a) => { a.href = waLink(t("msg.hello")); a.target = "_blank"; a.rel = "noopener"; });
    if (CONTACT.email) $$(".js-email").forEach((a) => { a.href = mailLink(t("mail.subject")); });
  }
  $$(".js-whatsapp-number").forEach((s) => { s.textContent = CONTACT.whatsappDisplay; });
  if (CONTACT.email) $$(".js-email-address").forEach((s) => { s.textContent = CONTACT.email; });
  else $$(".js-email").forEach((a) => a.remove());
  if (CONTACT.address) $("#office-address").textContent = CONTACT.address;
  else $("#office-address").closest("li").remove();
  $("#year").textContent = new Date().getFullYear();

  /* ---------- Mobile menu ---------- */
  const toggle = $(".menu-toggle"), nav = $("#nav");
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", open);
  });
  $$("#nav a").forEach((a) => a.addEventListener("click", () => { nav.classList.remove("is-open"); toggle.setAttribute("aria-expanded", "false"); }));

  /* ---------- Offers ---------- */
  const state = { level: "", intake: "", field: "", q: "", noCsca: false, sort: "code" };
  const grid = $("#offer-grid");

  function programPreview(o) {
    const deg = o.programs.filter((p) => /Bachelor|Master|Diploma/.test(p.level) && p.items.length);
    const all = deg.flatMap((p) => p.items.map((i) => d(i).replace(/\s*\(.*?\)/, "")));
    const src = all.length ? all : o.programs.flatMap((p) => p.items.map(d));
    const shown = src.slice(0, 4);
    const more = src.length - shown.length;
    return `<strong>${deg.length ? t("card.programs") : t("card.courses")}:</strong> ${esc(shown.join(", "))}${more > 0 ? ` <span>${t("card.more", { n: more })}</span>` : ""}`;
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
  const intakeText = (o) => offerIntakes(o).map((m) => lang === "en" ? t("m." + m) : t("m." + m).toLowerCase()).join(` ${t("and")} `);

  /* Search looks at both English and the current language */
  const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  function matches(o) {
    if (state.level && !o.levels.includes(state.level)) return false;
    if (state.intake && !hasIntake(o, state.intake, state.level)) return false;
    if (state.field && !o.fields.includes(state.field)) return false;
    if (state.noCsca && o.csca) return false;
    if (state.q) {
      const words = [o.city, o.province, o.kind, ...o.tags, ...o.programs.flatMap((p) => [p.level, ...p.items])];
      const hay = norm(words.join(" ") + " " + words.map(d).join(" "));
      if (!norm(state.q).split(/\s+/).every((w) => hay.includes(w))) return false;
    }
    return true;
  }

  function card(o) {
    return `
      <article class="offer" data-accent="${o.fields[0]}">
        <div class="offer-top">
          <span class="offer-code">${o.code}</span>
          ${o.csca ? `<span class="badge badge-req">${t("badge.csca")}</span>` : `<span class="badge badge-free">${t("badge.noCsca")}</span>`}
        </div>
        <div class="offer-body">
          <h3>${esc(d(o.kind))}</h3>
          <p class="offer-place">${esc(o.city)}, ${esc(d(o.province))}</p>
          <p class="offer-intake">${t("card.intake")}: ${intakeText(o)}</p>
          <div class="levels">${o.levels.map((l) => `<span class="level">${t("lvl." + l)}</span>`).join("")}</div>
          <p class="offer-programs">${programPreview(o)}</p>
        </div>
        <div class="offer-foot">
          <div class="price"><small>${t("card.tuitionFrom")}</small><b>${fmt(o.from)}</b> <span>${t("card.perYear")}</span></div>
          <button class="link-btn" data-open="${o.code}">${t("card.details")}</button>
        </div>
      </article>`;
  }

  function render() {
    let list = offers.filter(matches);
    if (state.sort === "price") list = [...list].sort((a, b) => a.from - b.from);
    grid.innerHTML = list.length ? list.map(card).join("") : `<div class="empty">${t("empty")}</div>`;
    $("#results-line").textContent = t("results", { n: list.length, t: offers.length });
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

  /* ---------- Detail dialog ---------- */
  const dlg = $("#offer-dialog"), body = $("#dlg-body");
  let openCode = null;
  const ul = (arr) => `<ul class="dlg-list">${arr.map((x) => `<li>${esc(d(x))}</li>`).join("")}</ul>`;

  function detail(o) {
    const progs = o.programs.map((p) => `
      <div class="prog-block">
        <h4>${esc(d(p.level))}</h4>
        ${p.note ? `<p class="prog-note">${esc(d(p.note))}</p>` : ""}
        ${p.items.length ? `<ul>${p.items.map((i) => `<li>${esc(d(i))}</li>`).join("")}</ul>` : ""}
      </div>`).join("");

    const row = ([k, v]) => `<tr><th>${esc(d(k))}</th><td>${esc(d(v))}</td></tr>`;
    const feeRows = [
      `<tr class="sub"><th colspan="2">${t("dlg.tuition")}</th></tr>`,
      ...o.tuition.map(row),
      `<tr class="sub"><th colspan="2">${t("dlg.housing")}</th></tr>`,
      ...o.housing.map((h) => `<tr><td colspan="2" style="font-weight:400">${esc(d(h))}</td></tr>`),
      ...(o.otherFees.length ? [`<tr class="sub"><th colspan="2">${t("dlg.other")}</th></tr>`, ...o.otherFees.map(row)] : [])
    ].join("");

    const ask = t("msg.offer", { code: o.code, kind: d(o.kind), city: o.city });

    return `
      <div class="dlg-head">
        <div>
          <span class="offer-code">${o.code} · ${o.csca ? t("dlg.cscaReq") : t("badge.noCsca")}</span>
          <h2 id="dlg-title">${esc(d(o.kind))}</h2>
          <p class="offer-place">${esc(o.city)}, ${esc(d(o.province))} · ${t("dlg.intakes")}: ${intakeText(o)}</p>
        </div>
        <button class="dlg-close" data-close>${t("dlg.close")}</button>
      </div>
      <div class="dlg-content">
        <div class="dlg-tags">${o.tags.map((x) => `<span>${esc(d(x))}</span>`).join("")}</div>

        <section class="dlg-sec"><h3>${t("dlg.programs")}</h3>${progs}</section>

        <section class="dlg-sec">
          <h3>${t("dlg.fees")}</h3>
          ${o.otonePrice ? `<p class="special">${t("dlg.special")}</p>` : ""}
          <table class="fee-table"><tbody>${feeRows}</tbody></table>
        </section>

        ${o.scholarships.length ? `<section class="dlg-sec"><h3>${t("dlg.schol")}</h3>${ul(o.scholarships)}</section>` : ""}

        <section class="dlg-sec dlg-two">
          <div><h3>${t("dlg.docs")}</h3>${ul(o.documents)}</div>
          <div>
            <h3>${t("dlg.elig")}</h3>${ul(o.eligibility)}
            <h3 style="margin-top:20px">${t("dlg.deadline")}</h3><p>${esc(d(o.deadline))}</p>
            ${o.interview ? `<p style="margin-top:8px;color:var(--ink-2);font-size:.92rem">${t("dlg.interview")}</p>` : ""}
          </div>
        </section>

        <div class="dlg-actions">
          <a class="btn" href="${waLink(ask)}" target="_blank" rel="noopener">${t("dlg.askWa", { code: o.code })}</a>
          ${CONTACT.email ? `<a class="btn btn-ghost" href="${mailLink(t("mail.offerSubject", { code: o.code }), ask)}">${t("dlg.email", { code: o.code })}</a>` : ""}
        </div>
      </div>`;
  }

  function showOffer(code) {
    const o = offers.find((x) => x.code === code);
    if (!o) return;
    openCode = code;
    body.innerHTML = detail(o);
    if (!dlg.open) { dlg.showModal(); body.scrollTop = 0; dlg.scrollTop = 0; }
  }
  grid.addEventListener("click", (e) => {
    const b = e.target.closest("[data-open]");
    if (b) showOffer(b.dataset.open);
  });
  dlg.addEventListener("click", (e) => {
    if (e.target === dlg || e.target.closest("[data-close]")) dlg.close();
  });

  applyStatic();
  render();
})();
