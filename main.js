(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Contact and social links from config.js
  const site = window.SITE || {};
  $$("[data-link]").forEach(a => {
    const key = a.dataset.link, v = site[key];
    if (!v) return;
    a.href = key === "email" ? "mailto:" + v : v;
    if (key === "email") a.textContent = v;
    a.closest("[data-wrap]").hidden = false;
  });

  // Mobile menu
  const menu = $("#menu"), list = $("nav ul");
  menu.addEventListener("click", () => menu.setAttribute("aria-expanded", list.classList.toggle("open")));

  // Screenshots: show the designed cover until a real image file exists
  $$(".shot img").forEach(img => {
    img.addEventListener("error", () => img.remove());
    if (img.complete && !img.naturalWidth) img.remove();
  });

  // Fade in on scroll
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { threshold: 0.1 });
  $$(".reveal").forEach(el => io.observe(el));

  // Try-a-vibe demo
  const demo = $(".demo");
  if (demo) $$(".toggles button").forEach(b => b.addEventListener("click", () => {
    demo.dataset.vibe = b.dataset.vibe;
    $("h3", demo).textContent = b.dataset.title;
    $("p", demo).textContent = b.dataset.text;
    $$(".toggles button").forEach(o => o.setAttribute("aria-pressed", o === b));
  }));

  // Process timeline fills as you scroll
  const line = $(".timeline .fill");
  if (line) {
    const draw = () => {
      const r = line.parentElement.getBoundingClientRect();
      line.style.height = Math.max(0, Math.min(r.height, innerHeight * 0.7 - r.top)) + "px";
    };
    addEventListener("scroll", draw, { passive: true }); draw();
  }

  // Contact form (Netlify Forms)
  const form = $("form[name=project-inquiry]");
  if (form) form.addEventListener("submit", async e => {
    e.preventDefault();
    const status = $("#status"), btn = $("button[type=submit]", form);
    btn.disabled = true; status.textContent = "Sending…";
    try {
      const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(new FormData(form)).toString()
      });
      if (!res.ok) throw new Error(res.status);
      location.href = "/thanks.html";
    } catch {
      status.textContent = "That didn't send. Your answers are still here, so please try again.";
      btn.disabled = false;
    }
  });

  if (calm) return;

  // Cursor glow and card tilt (mouse only)
  if (matchMedia("(pointer: fine)").matches) {
    const glow = $("#glow");
    addEventListener("pointermove", e => glow.style.transform = `translate(${e.clientX - 260}px,${e.clientY - 260}px)`);
    $$(".tilt").forEach(c => {
      c.addEventListener("pointermove", e => {
        const r = c.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        c.style.transform = `perspective(800px) rotateX(${-y * 8}deg) rotateY(${x * 8}deg)`;
      });
      c.addEventListener("pointerleave", () => c.style.transform = "");
    });
  }

  // Starfield
  const cv = $("#stars"), ctx = cv.getContext("2d");
  let stars = [];
  const size = () => {
    cv.width = innerWidth; cv.height = innerHeight;
    stars = Array.from({ length: Math.min(110, innerWidth / 10) }, () =>
      ({ x: Math.random() * cv.width, y: Math.random() * cv.height, r: Math.random() * 1.6 + 0.3 }));
  };
  const tick = () => {
    ctx.clearRect(0, 0, cv.width, cv.height);
    ctx.fillStyle = "rgba(203,176,255,.6)";
    stars.forEach(s => {
      s.y -= s.r * 0.12; if (s.y < 0) s.y = cv.height;
      ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 7); ctx.fill();
    });
    requestAnimationFrame(tick);
  };
  addEventListener("resize", size); size(); tick();
})();
