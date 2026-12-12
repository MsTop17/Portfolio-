/* helpers */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
// image with grey placeholder: if the file is missing the grey box + file name stays visible
const ph = (src, label, extra = "") =>
  `<div class="ph" data-label="${label}" ${extra}><img src="${src}" alt="${SITE.name} - ${label}" loading="lazy" onerror="this.remove()"></div>`;

/* header, footer, booking drawer (edit nav once, here) */
const page = location.pathname.split("/").pop() || "index.html";
const links = [["Home", "index.html"], ["Gallery", "gallery.html"], ...SECTIONS.map(s => [s, s.toLowerCase() + ".html"])];
document.title = SITE.name + " | " + (document.body.dataset.page || "Model");
document.body.insertAdjacentHTML("afterbegin",
  `<div class="topbar"><span>Available worldwide</span><span>Bookings open</span><a data-insta>${SITE.handle}</a></div>
   <header class="hd"><a class="logo" href="index.html">${SITE.name}</a>
   <nav>${links.map(l => `<a href="${l[1]}" class="${l[1] === page ? "on" : ""}">${l[0]}</a>`).join("")}</nav>
   <button class="btn" data-book>Book Me</button></header>`);
document.body.insertAdjacentHTML("beforeend",
  `<footer class="ft"><p>&copy; ${new Date().getFullYear()} ${SITE.name}. All rights reserved.</p>
   <p><a data-mail>Email</a> &nbsp; <a data-insta target="_blank" rel="noopener">Instagram</a></p></footer>
   <div id="ov"></div>
   <aside id="drawer" aria-label="Book me"><button id="dx" aria-label="Close">&times;</button>
   <h2>Book Me</h2><p>Tell me about your project.</p>
   <form id="bf"><input name="n" placeholder="Your name" required><input name="e" type="email" placeholder="Email" required>
   <input name="d" placeholder="Date / location"><textarea name="m" rows="4" placeholder="Project details"></textarea>
   <button class="btn light">Send request</button></form><p class="small">Rates on request.</p></aside>`);

$$("[data-bind]").forEach(el => el.textContent = SITE[el.dataset.bind]);
$$("[data-mail]").forEach(el => el.href = "mailto:" + SITE.email);
$$("[data-insta]").forEach(el => el.href = SITE.instagram);

/* booking drawer */
const bookOpen = v => document.body.classList.toggle("book-open", v);
$$("[data-book]").forEach(b => b.onclick = () => bookOpen(true));
$("#ov").onclick = $("#dx").onclick = () => bookOpen(false);
$("#bf").onsubmit = e => {
  e.preventDefault(); const f = e.target;
  location.href = "mailto:" + SITE.email + "?subject=" + encodeURIComponent("Booking request - " + f.n.value) +
    "&body=" + encodeURIComponent(`Name: ${f.n.value}\nEmail: ${f.e.value}\nDate/location: ${f.d.value}\n\n${f.m.value}`);
};

/* HOME: stats, slider, section tiles */
if ($("#stats")) $("#stats").innerHTML = SITE.stats.map(s => `<li><small>${s[0]}</small><b>${s[1]}</b></li>`).join("");
if ($("#cats")) $("#cats").innerHTML = SECTIONS.map(t => `<a class="cat" href="${t.toLowerCase()}.html">${ph("assets/images/sections/" + t.toLowerCase() + ".jpg", t)}<div><h3>${t}</h3><small>View &rarr;</small></div></a>`).join("");
const tr = $("#track");
if (tr) {
  tr.innerHTML = SITE.slider.map((f, i) => `<a class="slide" href="gallery.html">${ph("assets/images/slider/" + f, "slider/" + f)}<span>0${i + 1}</span></a>`).join("");
  let down = false, moved = false, x0 = 0, s0 = 0;
  tr.onpointerdown = e => { down = true; moved = false; x0 = e.clientX; s0 = tr.scrollLeft; };
  tr.onpointermove = e => {
    if (!down) return; const dx = e.clientX - x0;
    if (Math.abs(dx) > 5) { moved = true; tr.style.scrollSnapType = "none"; }
    tr.scrollLeft = s0 - dx;
  };
  addEventListener("pointerup", () => { down = false; tr.style.scrollSnapType = ""; });
  tr.addEventListener("click", e => { if (moved) { e.preventDefault(); moved = false; } }, true);
  $("#prev").onclick = () => tr.scrollBy({ left: -tr.clientWidth * .6, behavior: "smooth" });
  $("#next").onclick = () => tr.scrollBy({ left: tr.clientWidth * .6, behavior: "smooth" });
}

/* GALLERY: masonry + lightbox */
const mas = $("#masonry");
if (mas) {
  const G = SITE.gallery, src = i => "assets/images/gallery/" + G[i][0];
  mas.innerHTML = G.map((g, i) => ph(src(i), g[0], `style="aspect-ratio:${g[1]}" data-i="${i}"`)).join("");
  document.body.insertAdjacentHTML("beforeend", `<div id="lb"><button class="lbb" id="lx">&times;</button><button class="lbb" id="lp">&lsaquo;</button><button class="lbb" id="ln">&rsaquo;</button><div id="lbi"></div></div>`);
  let cur = 0;
  const show = i => { cur = (i + G.length) % G.length; $("#lbi").innerHTML = ph(src(cur), G[cur][0], `style="aspect-ratio:${G[cur][1]}"`); $("#lb").classList.add("on"); };
  mas.onclick = e => { const t = e.target.closest(".ph"); if (t) show(+t.dataset.i); };
  $("#lx").onclick = () => $("#lb").classList.remove("on");
  $("#lp").onclick = () => show(cur - 1); $("#ln").onclick = () => show(cur + 1);
  addEventListener("keydown", e => {
    if (!$("#lb").classList.contains("on")) return;
    if (e.key === "Escape") $("#lb").classList.remove("on");
    if (e.key === "ArrowLeft") show(cur - 1); if (e.key === "ArrowRight") show(cur + 1);
  });
}

/* SECTION PAGES: one photo + measurements */
const sp = $("#secphoto");
if (sp) {
  const slug = document.body.dataset.slug;
  sp.innerHTML = ph("assets/images/sections/" + slug + ".jpg", "sections/" + slug + ".jpg");
  $("#meas").innerHTML = SITE.measurements.map(m => `<div><span>${m[0]}</span><b>${m[1]}</b></div>`).join("");
  $("#others").innerHTML = SECTIONS.filter(s => s.toLowerCase() !== slug).map(s => `<a class="link" href="${s.toLowerCase()}.html">${s} &rarr;</a>`).join(" &nbsp; ");
}

/* ANIMATIONS: simple scroll reveal. Add your own motion below / in css/style.css (ANIMATIONS section) */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 });
$$(".reveal, .masonry .ph").forEach(el => { el.classList.add("reveal"); io.observe(el); });
