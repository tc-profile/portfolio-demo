/*
 * main.js — rendering + interactions for the portfolio.
 * Content comes from src/data/portfolio.js (window.PORTFOLIO).
 */
(function () {
  "use strict";
  const D = window.PORTFOLIO || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const el = (tag, cls, html) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  };
  const esc = (s) =>
    String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  // Flag that JS is active — CSS only hides [data-reveal] when this is set,
  // so content is never permanently invisible if something fails.
  document.documentElement.classList.add("js");

  // Declared up here (not with `let` further down) because revealObserve() is
  // invoked early — during project rendering — before its later position runs.
  let io = null;

  /* -------------------- Year -------------------- */
  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* -------------------- Logo strip -------------------- */
  const logoStrip = $("#logoStrip");
  if (logoStrip && D.logos) {
    D.logos.forEach((name) => {
      const chip = el("span", "logo-chip", `<span class="logo-chip__dot"></span>${esc(name)}`);
      logoStrip.appendChild(chip);
    });
  }

  /* -------------------- Expertise -------------------- */
  const eGrid = $("#expertiseGrid");
  if (eGrid && D.expertise) {
    D.expertise.forEach((x) => {
      const tags = x.tags.map((t) => `<span class="chip">${esc(t)}</span>`).join("");
      const card = el(
        "article",
        "exp-card",
        `<div class="exp-card__icon" aria-hidden="true">${x.icon}</div>
         <h3>${esc(x.title)}</h3>
         <p>${esc(x.blurb)}</p>
         <div class="chips">${tags}</div>`
      );
      card.setAttribute("data-reveal", "");
      eGrid.appendChild(card);
    });
  }

  /* -------------------- Timeline -------------------- */
  const timeline = $("#timeline");
  if (timeline && D.experience) {
    D.experience.forEach((job) => {
      const points = job.points.map((p) => `<li>${esc(p)}</li>`).join("");
      const tags = job.tags.map((t) => `<span class="chip chip--soft">${esc(t)}</span>`).join("");
      const li = el(
        "li",
        "timeline__item",
        `<div class="timeline__marker" aria-hidden="true"></div>
         <div class="timeline__content">
           <div class="timeline__top">
             <div>
               <h3 class="timeline__role">${esc(job.role)}</h3>
               <p class="timeline__org">${esc(job.org)} <span class="dot">·</span> ${esc(job.location)}</p>
             </div>
             <span class="timeline__period">${esc(job.period)}</span>
           </div>
           <ul class="timeline__points">${points}</ul>
           <div class="chips">${tags}</div>
         </div>`
      );
      li.setAttribute("data-reveal", "");
      timeline.appendChild(li);
    });
  }

  /* -------------------- Projects + filters -------------------- */
  const cards = $("#projectCards");
  const filters = $("#projectFilters");
  if (cards && D.projects) {
    const cats = ["All", ...Array.from(new Set(D.projects.map((p) => p.category)))];

    const renderCards = (cat) => {
      cards.innerHTML = "";
      D.projects
        .filter((p) => cat === "All" || p.category === cat)
        .forEach((p) => {
          const metrics = p.metrics
            .map((m) => `<div class="metric"><span class="metric__num">${esc(m[0])}</span><span class="metric__label">${esc(m[1])}</span></div>`)
            .join("");
          const stack = p.stack.map((s) => `<span class="chip">${esc(s)}</span>`).join("");
          const card = el(
            "article",
            `work-card work-card--${esc(p.accent || "blue")}`,
            `<div class="work-card__glow" aria-hidden="true"></div>
             <div class="work-card__head">
               <span class="work-card__cat">${esc(p.category)}</span>
               <span class="work-card__arrow" aria-hidden="true">↗</span>
             </div>
             <h3 class="work-card__title">${esc(p.title)}</h3>
             <p class="work-card__summary">${esc(p.summary)}</p>
             <div class="work-card__metrics">${metrics}</div>
             <div class="chips">${stack}</div>`
          );
          card.setAttribute("data-reveal", "");
          cards.appendChild(card);
        });
      revealObserve();
    };

    if (filters) {
      cats.forEach((c, i) => {
        const b = el("button", "filter" + (i === 0 ? " is-active" : ""), esc(c));
        b.setAttribute("role", "tab");
        b.addEventListener("click", () => {
          $$(".filter", filters).forEach((x) => x.classList.remove("is-active"));
          b.classList.add("is-active");
          renderCards(c);
        });
        filters.appendChild(b);
      });
    }
    renderCards("All");
  }

  /* -------------------- Speaking -------------------- */
  const speaking = $("#speakingList");
  if (speaking && D.speaking) {
    D.speaking.forEach((s) => {
      const row = el(
        "article",
        "talk",
        `<span class="talk__type">${esc(s.type)}</span>
         <div class="talk__body">
           <h3>${esc(s.title)}</h3>
           <p>${esc(s.venue)}</p>
         </div>
         <span class="talk__year">${esc(s.year)}</span>`
      );
      row.setAttribute("data-reveal", "");
      speaking.appendChild(row);
    });
  }

  /* -------------------- Quotes -------------------- */
  const quotes = $("#quotes");
  if (quotes && D.quotes) {
    D.quotes.forEach((q) => {
      const initials = q.name.split(" ").map((w) => w[0]).join("").slice(0, 2);
      const card = el(
        "figure",
        "quote",
        `<blockquote>“${esc(q.text)}”</blockquote>
         <figcaption>
           <span class="quote__avatar" aria-hidden="true">${esc(initials)}</span>
           <span><strong>${esc(q.name)}</strong><br/>${esc(q.title)}</span>
         </figcaption>`
      );
      card.setAttribute("data-reveal", "");
      quotes.appendChild(card);
    });
  }

  /* -------------------- Reveal on scroll -------------------- */
  function revealObserve() {
    if (!("IntersectionObserver" in window)) {
      $$("[data-reveal]").forEach((n) => n.classList.add("is-visible"));
      return;
    }
    if (!io) {
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("is-visible");
              io.unobserve(e.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
      );
    }
    $$("[data-reveal]:not(.is-visible)").forEach((n) => io.observe(n));
  }
  revealObserve();

  // Reveal anything already in (or near) the viewport immediately, so the top
  // of the page is never left blank waiting on the IntersectionObserver.
  const revealInView = () => {
    const vh = window.innerHeight || document.documentElement.clientHeight;
    $$("[data-reveal]:not(.is-visible)").forEach((n) => {
      if (n.getBoundingClientRect().top < vh * 0.95) n.classList.add("is-visible");
    });
  };
  revealInView();
  requestAnimationFrame(revealInView);

  // Hard failsafe — independent of the load event AND the observer. Guarantees
  // content is never permanently hidden, even if either mechanism misfires.
  setTimeout(() => $$("[data-reveal]:not(.is-visible)").forEach((n) => n.classList.add("is-visible")), 1800);

  /* -------------------- Count-up stats -------------------- */
  const counters = $$(".stat__num");
  const runCount = (node) => {
    const target = parseFloat(node.dataset.count) || 0;
    const prefix = node.dataset.prefix || "";
    const suffix = node.dataset.suffix || "";
    const dur = 1400;
    const start = performance.now();
    const step = (now) => {
      const t = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      node.textContent = prefix + Math.round(target * eased) + suffix;
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  if ("IntersectionObserver" in window && counters.length) {
    const cO = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            runCount(e.target);
            cO.unobserve(e.target);
          }
        });
      },
      { threshold: 0.5 }
    );
    counters.forEach((c) => cO.observe(c));
  } else {
    counters.forEach(runCount);
  }

  /* -------------------- Nav: scroll state, progress, active link -------------------- */
  const nav = $("#nav");
  const progress = $("#scrollProgress");
  const onScroll = () => {
    const y = window.scrollY;
    if (nav) nav.classList.toggle("is-scrolled", y > 20);
    if (progress) {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.transform = `scaleX(${h > 0 ? y / h : 0})`;
    }
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Active nav link via section observer
  const navLinks = $$(".nav__links a");
  const sections = navLinks
    .map((a) => document.getElementById(a.getAttribute("href").slice(1)))
    .filter(Boolean);
  if ("IntersectionObserver" in window && sections.length) {
    const sO = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const id = e.target.id;
            navLinks.forEach((a) =>
              a.classList.toggle("is-active", a.getAttribute("href") === "#" + id)
            );
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => sO.observe(s));
  }

  /* -------------------- Mobile menu -------------------- */
  const toggle = $("#navToggle");
  const mobile = $("#navMobile");
  if (toggle && mobile) {
    const close = () => {
      mobile.classList.remove("is-open");
      toggle.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    };
    toggle.addEventListener("click", () => {
      const open = mobile.classList.toggle("is-open");
      toggle.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
    });
    $$("a", mobile).forEach((a) => a.addEventListener("click", close));
  }

  /* -------------------- Smooth anchor scroll -------------------- */
  $$('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const id = a.getAttribute("href");
      if (id.length < 2) return;
      const t = document.querySelector(id);
      if (t) {
        e.preventDefault();
        t.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  /* -------------------- Contact form (client-side only) -------------------- */
  const form = $("#contactForm");
  const note = $("#formNote");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("#cf-name").value.trim();
      const email = $("#cf-email").value.trim();
      const msg = $("#cf-msg").value.trim();
      const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      if (!name || !validEmail || !msg) {
        note.textContent = "Please add your name, a valid email, and a short message.";
        note.className = "contact-form__note is-error";
        return;
      }
      // No backend: hand off to the user's email client.
      const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
      const body = encodeURIComponent(`${msg}\n\n— ${name} (${email})`);
      window.location.href = `mailto:tim.chowdary@gmail.com?subject=${subject}&body=${body}`;
      note.textContent = "Thanks! Your email client should open — or reach me directly at tim.chowdary@gmail.com.";
      note.className = "contact-form__note is-ok";
      form.reset();
    });
  }
})();
