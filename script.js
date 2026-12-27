(() => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* =========================================================
     1. Hero: Per-character wavy rainbow split
     ========================================================= */
  const heroNameText = document.getElementById("hero-name-text");
  if (heroNameText) {
    const raw = heroNameText.textContent.trim();
    const words = raw.split(/\s+/);
    heroNameText.textContent = "";

    let charIndex = 0;
    const totalChars = raw.replace(/\s+/g, "").length;

    words.forEach((word) => {
      const wordSpan = document.createElement("span");
      wordSpan.className = "hero-word";

      Array.from(word).forEach((ch) => {
        const charSpan = document.createElement("span");
        charSpan.className = "hero-char";
        charSpan.textContent = ch;
        const pct = totalChars > 1 ? (charIndex / (totalChars - 1)) * 100 : 0;
        charSpan.style.setProperty("--i", String(charIndex));
        charSpan.style.setProperty("--char-pos", `${pct.toFixed(1)}%`);
        wordSpan.appendChild(charSpan);
        charIndex += 1;
      });

      heroNameText.appendChild(wordSpan);
    });

    // Diagonal slice: two identical copies, each clipped to one half of the cut
    const sliceB = heroNameText.cloneNode(true);
    sliceB.removeAttribute("id");
    sliceB.setAttribute("aria-hidden", "true");
    heroNameText.classList.add("slice-a");
    sliceB.classList.add("slice-b");
    heroNameText.parentNode.appendChild(sliceB);
  }

  /* =========================================================
     2. Background Canvas: Connected small black round nodes
     ========================================================= */
  const canvas = document.getElementById("network-canvas");
  const ctx = canvas ? canvas.getContext("2d") : null;

  if (canvas && ctx) {
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let nodes = [];
    let pulses = [];
    let lastScrollY = window.scrollY;
    let scrollVelocity = 0;

    const pointer = { x: null, y: null, active: false };

    const getNodeCount = (w, h) => {
      const area = w * h;
      return Math.max(26, Math.min(52, Math.round(area / 32000)));
    };

    const getLinkDistance = (w) => {
      if (w < 640) return 118;
      if (w < 1100) return 148;
      return 168;
    };

    function createNodes() {
      const count = getNodeCount(width, height);
      nodes = Array.from({ length: count }, () => {
        const speed = 0.22 + Math.random() * 0.42;
        const angle = Math.random() * Math.PI * 2;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          r: 1.9 + Math.random() * 2.1,
          hollow: Math.random() < 0.16,
        };
      });
    }

    function resizeCanvas() {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createNodes();
    }

    resizeCanvas();
    window.addEventListener("resize", () => {
      clearTimeout(resizeCanvas._t);
      resizeCanvas._t = setTimeout(resizeCanvas, 140);
    });

    window.addEventListener(
      "pointermove",
      (e) => {
        pointer.x = e.clientX;
        pointer.y = e.clientY;
        pointer.active = true;
      },
      { passive: true }
    );

    window.addEventListener("pointerleave", () => {
      pointer.active = false;
    });

    window.addEventListener("click", (e) => {
      if (e.target.closest("button, .project-card, .lightbox-panel")) return;
      pulses.push({ x: e.clientX, y: e.clientY, r: 0, alpha: 0.22 });
    });

    function drawNetwork() {
      ctx.clearRect(0, 0, width, height);

      const currentScroll = window.scrollY;
      scrollVelocity += (currentScroll - lastScrollY - scrollVelocity) * 0.14;
      lastScrollY = currentScroll;
      const maxDist = getLinkDistance(width);
      const maxDistSq = maxDist * maxDist;

      // Update nodes
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (!prefersReducedMotion) {
          n.x += n.vx;
          n.y += n.vy - Math.max(-2.2, Math.min(2.2, scrollVelocity * 0.045));
        }

        // Gentle edge wrap
        const margin = 16;
        if (n.x < -margin) n.x = width + margin;
        if (n.x > width + margin) n.x = -margin;
        if (n.y < -margin) n.y = height + margin;
        if (n.y > height + margin) n.y = -margin;

        // Subtle attraction toward cursor
        if (pointer.active && !prefersReducedMotion) {
          const dx = pointer.x - n.x;
          const dy = pointer.y - n.y;
          const d = Math.hypot(dx, dy);
          if (d > 24 && d < 200) {
            n.x += (dx / d) * 0.18;
            n.y += (dy / d) * 0.18;
          }
        }
      }

      // Draw connecting lines between nodes
      ctx.lineWidth = 0.85;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dSq = dx * dx + dy * dy;
          if (dSq < maxDistSq) {
            const dist = Math.sqrt(dSq);
            const alpha = (1 - dist / maxDist) * 0.28;
            ctx.strokeStyle = `rgba(14, 14, 17, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        // Link to pointer
        if (pointer.active) {
          const dx = a.x - pointer.x;
          const dy = a.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist * 1.15) {
            const alpha = (1 - dist / (maxDist * 1.15)) * 0.34;
            ctx.strokeStyle = `rgba(14, 14, 17, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }
      }

      // Draw subtle click ripples
      for (let i = pulses.length - 1; i >= 0; i--) {
        const p = pulses[i];
        p.r += 5.5;
        p.alpha *= 0.94;
        if (p.alpha < 0.01) {
          pulses.splice(i, 1);
          continue;
        }
        ctx.strokeStyle = `rgba(14, 14, 17, ${p.alpha.toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Draw round black nodes
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        if (n.hollow) {
          ctx.fillStyle = "#f6f6f3";
          ctx.fill();
          ctx.strokeStyle = "rgba(14, 14, 17, 0.85)";
          ctx.lineWidth = 1.4;
          ctx.stroke();
        } else {
          ctx.fillStyle = "rgba(14, 14, 17, 0.88)";
          ctx.fill();
        }
      }

      if (!prefersReducedMotion) {
        requestAnimationFrame(drawNetwork);
      }
    }

    drawNetwork();
  }

  /* =========================================================
     3. Scroll progress bar + paired project glide-in
     ========================================================= */
  const progressBar = document.getElementById("scroll-progress");
  const projectCards = Array.from(document.querySelectorAll(".project-card"));

  const heroNameEl = document.getElementById("hero-name");
  const heroRoleEl = document.querySelector(".hero-role");

  function updateScrollEffects() {
    if (heroNameEl) {
      const p = Math.max(0, Math.min(1, window.scrollY / (window.innerHeight * 0.75)));
      const eased = 1 - Math.pow(1 - p, 2);
      heroNameEl.style.setProperty("--slice", eased.toFixed(4));
      if (heroRoleEl && p > 0) heroRoleEl.style.opacity = String(Math.max(0, 0.88 - p * 1.1));
    }
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar && docHeight > 0) {
      const pct = Math.max(0, Math.min(100, (window.scrollY / docHeight) * 100));
      progressBar.style.width = `${pct}%`;
    }

    if (prefersReducedMotion) return;

    const vh = window.innerHeight;
    for (const card of projectCards) {
      const rect = card.getBoundingClientRect();
      // Start sliding in when card top enters 98% of viewport, settle cleanly at 56%
      const start = vh * 0.98;
      const end = vh * 0.54;
      const rawProgress = (start - rect.top) / (start - end);
      const clamped = Math.max(0, Math.min(1, rawProgress));
      // Smooth cubic ease-out
      const eased = 1 - Math.pow(1 - clamped, 3);
      card.style.setProperty("--progress", eased.toFixed(4));
    }
  }

  let ticking = false;
  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(() => {
          updateScrollEffects();
          ticking = false;
        });
      }
    },
    { passive: true }
  );
  window.addEventListener("resize", updateScrollEffects);
  updateScrollEffects();

  // Reveal headings
  const revealObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.2 }
  );
  document.querySelectorAll(".reveal-up").forEach((el) => revealObserver.observe(el));

  /* =========================================================
     4. Lightbox preview for project cards
     ========================================================= */
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxIndex = document.getElementById("lightbox-index");

  const PROJECT_DETAILS = {
  "gym3d-studio": {
    "tagline": "Tarayıcıda çalışan interaktif 3D anatomi ve spor bilimi platformu",
    "desc": "Tam ekran Three.js sahnesinde 3D insan vücudunu, kas gruplarını ve egzersiz biyomekaniğini keşfedebileceğin; yeni başlayanlar için hazırlanmış 3 günlük bir spor planı ve kaynaklı spor bilimi veri tabanı içeren açık kaynak bir uygulama.",
    "stats": [
      [
        "21",
        "kas grubu"
      ],
      [
        "81",
        "hareket"
      ],
      [
        "12",
        "spor dalı"
      ],
      [
        "50",
        "DOI kaynağı"
      ]
    ],
    "items": [
      "Herhangi bir kasa tıklayarak görevini, haftalık hacmini ve sinerjist kaslarını incele",
      "Ten, Stüdyo ve X-Ray olmak üzere 3 farklı görünüm modu",
      "Kasılma temposuyla senkron parlayan birincil ve yardımcı kaslar",
      "6 kamera açısı ve 0,5x – 1,5x hız seçici ile canlı hareket animasyonları",
      "Yeni başlayanlar için haftada 3 gün tam vücut spor planı"
    ],
    "tags": [
      "Three.js",
      "WebGL",
      "Vite",
      "JavaScript"
    ]
  },
  "qwen-negotiation-lora": {
    "tagline": "Alanına özel ince ayarlanmış, yerelde çalışan müzakere koçu modeli",
    "desc": "Qwen2.5 modelini özel bir müzakere soru-cevap veri setiyle LoRA / QLoRA yöntemiyle ince ayarlayıp GGUF ve Ollama ile internetsiz, yalnızca CPU ile çalışan bir sohbet modeline dönüştüren uçtan uca ve tekrarlanabilir bir hat.",
    "stats": [
      [
        "5.744",
        "örnek (v1)"
      ],
      [
        "15.811",
        "kayıt (v2)"
      ],
      [
        "%0,24",
        "eğitilen parametre"
      ],
      [
        "1,9 GB",
        "q4_K_M model"
      ]
    ],
    "items": [
      "Veri hazırlama → eğitim → birleştirme → GGUF → nicemleme → Ollama akışı",
      "v1: Qwen2.5-3B üzerinde LoRA; v2: Qwen2.5-7B QLoRA, Colab T4'te eğitim kaybı 2,73'ten 2,24'e düştü",
      "LoRA adaptörü yalnızca yaklaşık 14 MB; herkese açık temel modelin üstüne takılıyor",
      "Sonuçlar ve sınırlılıklar dürüstçe raporlanmış"
    ],
    "tags": [
      "Python",
      "LoRA",
      "QLoRA",
      "Jupyter",
      "GGUF",
      "Ollama"
    ]
  },
  "EasyScrape": {
    "tagline": "Tek komutla çalışan medya indirici",
    "desc": "Bir bağlantı ya da .txt listesi veriyorsun; EasyScrape platformu otomatik tanıyor, doğru indirme servisine yönlendiriyor ve doğrulanmış MP4 dosyasını seçtiğin klasöre kaydediyor.",
    "stats": [
      [
        "8",
        "platform"
      ],
      [
        "1080p",
        "öncelikli kalite"
      ],
      [
        "1",
        "komut"
      ]
    ],
    "items": [
      "YouTube, Instagram, X, Pinterest, Reddit, Threads, Facebook ve Spotify desteği",
      "1080p / 720p HD akışlara öncelik; doğrulanmış MP4 çıktısı",
      "Tek bağlantı ya da .txt listesiyle toplu indirme",
      "Varsayılan olarak Masaüstüne, istersen seçtiğin klasöre kayıt"
    ],
    "tags": [
      "Python",
      "CLI",
      "yt-dlp",
      "MIT"
    ]
  },
  "necrobyte": {
    "tagline": "Türkçe, yukarıdan görünüşlü 2D zombi hayatta kalma oyunu",
    "desc": "Yedi şehirlik büyük bir açık dünyada binalara girip ganimet toplayabilir, tüccarlardan ekipman alabilir ve arabayla sürülerin arasından geçebilirsin. HTML Canvas ve saf JavaScript ile yazıldı; kurulum, hesap ya da internet gerektirmez.",
    "stats": [
      [
        "7",
        "şehir"
      ],
      [
        "200+",
        "girilebilir bina"
      ],
      [
        "21",
        "yan görev"
      ],
      [
        "10",
        "silah"
      ]
    ],
    "items": [
      "Ana tahliye operasyonu, bosslar, görev günlüğü ve seviye geliştirmeleri",
      "Sürülebilir arabalar; zombi ezme, patlama, yangın ve garaj geliştirmeleri",
      "Görüş, ses ve yol bulma kullanan zombiler; dost savaşçılar ve paraşütlü airdroplar",
      "Şehir tüccarları, sekiz karakter kostümü ve on zombi modeli",
      "Tarayıcıda yerel kayıt, ses ve azaltılmış efekt seçenekleri"
    ],
    "tags": [
      "JavaScript",
      "HTML Canvas",
      "Node.js"
    ]
  },
  "sui-overflow-research": {
    "tagline": "Sui Overflow hackathonlarının karşılaştırmalı araştırma raporu",
    "desc": "2024, 2025 ve 2026 Sui Overflow hackathonlarındaki başvuru trendlerini, ödül yapılarını ve kazanan projeleri karşılaştıran; her ana rakamı resmî Sui Foundation duyurularıyla tek tek doğrulanmış bir araştırma çalışması.",
    "stats": [
      [
        "3",
        "hackathon yılı"
      ],
      [
        "7",
        "sayfa PDF"
      ],
      [
        "100%",
        "kaynaklı veri"
      ]
    ],
    "items": [
      "Başvuru sayısı, ödül yapısı ve kazanan proje karşılaştırmaları",
      "Her başlık rakamı kaynak ve erişim tarihiyle birlikte satır içi gösterilmiş",
      "Türkçe rapor hem Markdown hem biçimlendirilmiş PDF olarak hazır",
      "Rapor ve PDF üretim betikleri depoda mevcut"
    ],
    "tags": [
      "Araştırma",
      "Python",
      "Veri doğrulama",
      "PDF"
    ]
  },
  "matematik-notlari": {
    "tagline": "MCBÜ Büyük Veri Analistliği matematik dersi için interaktif not arşivi",
    "desc": "Manisa Celal Bayar Üniversitesi 1. sınıf matematik dersinin vize öncesi ve sonrası konularını, çıkmış soruları ve adım adım çözümleri tek bir arayüzde toplayan canlı bir web sitesi.",
    "stats": [
      [
        "148",
        "soru"
      ],
      [
        "9",
        "ana başlık"
      ]
    ],
    "items": [
      "Her soru için ayrı açılan Cevap, Not ve Adım Adım Çözüm kartları",
      "Formül kutuları, dikkat edilecek tuzaklar ve SVG matematik diyagramları",
      "KaTeX ile net matematik dizgisi",
      "Anlık arama ve kaydedilen açık / koyu tema",
      "Konu sonlarında orijinal el yazısı defter sayfaları"
    ],
    "tags": [
      "JavaScript",
      "KaTeX",
      "SVG",
      "GitHub Pages"
    ],
    "live": "https://tanerberkbayirli.github.io/matematik-notlari/"
  }
};

  function openLightbox(card) {
    if (!lightbox) return;
    const key = card.dataset.projectTitle || "";
    const d = PROJECT_DETAILS[key] || {};
    const $ = (id) => document.getElementById(id);
    $("lightbox-img").src = card.dataset.projectImage || "";
    $("lightbox-img").alt = `${key} görseli`;
    $("lightbox-title").textContent = key;
    $("lightbox-index").textContent = `Proje ${card.dataset.projectIndex || ""}`;
    $("detail-tagline").textContent = d.tagline || "";
    $("lightbox-desc").textContent = d.desc || card.dataset.projectDesc || "";
    $("detail-stats").innerHTML = (d.stats || []).map((s) => `<div class="stat"><strong>${s[0]}</strong><span>${s[1]}</span></div>`).join("");
    $("detail-list").innerHTML = (d.items || []).map((t) => `<li>${t}</li>`).join("");
    $("detail-tags").innerHTML = (d.tags || []).map((t) => `<span>${t}</span>`).join("");
    $("lightbox-link").href = card.dataset.projectUrl || "#";
    const live = $("lightbox-live");
    live.hidden = !d.live;
    if (d.live) live.href = d.live;
    const panel = lightbox.querySelector(".lightbox-panel");
    if (panel) panel.scrollTop = 0;
    lightbox.classList.add("is-open");
    document.getElementById("custom-cursor")?.classList.remove("is-project", "is-interactive", "is-hero-title");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  projectCards.forEach((card) => {
    card.addEventListener("click", () => openLightbox(card));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openLightbox(card);
      }
    });
  });

  document.querySelectorAll("[data-close-lightbox]").forEach((el) => {
    el.addEventListener("click", closeLightbox);
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox?.classList.contains("is-open")) {
      closeLightbox();
    }
  });

  /* =========================================================
     5. Capabilities: Fast & random "yapabiliyorum N" stream
     ========================================================= */
  const capabilities = [
    "Fine-tuning için veri hazırlayabilir, sentetik veri üretip düzenleyebilirim.",
    "Python ile web scraping araçları yazıp verileri kazıyabilir ve düzenleyebilirim.",
    "Ders notlarınızı düzenleyip internete yükleyerek arkadaşlarınızla birlikte kullanmanızı sağlayabilirim.",
    "Verilerinizi yorumlayabilirim.",
    "SEO ile web sitelerinizi üst sıralara taşıyabilirim.",
    "Kısaca her ihtiyacınız için bir çözüm üretebilirim.",
  ];
  const chipLabels = ["Fine-tuning verisi", "Sentetik veri", "Web scraping", "Python", "Veri yorumlama", "SEO", "Ders notları", "Veri düzenleme", "Çözüm üretme"];
  const accents = ["#0f172a", "#0052ff", "#0284c7", "#00b4d8", "#00a88f", "#2541b2", "#0e0e11"];

  const streamLayer = document.getElementById("capabilities-bg-stream");
  const spotlightWord = document.getElementById("spotlight-word");
  const toggleBtn = document.getElementById("toggle-stream");
  const toggleLabel = document.getElementById("toggle-label");

  let isPaused = false;
  let lastPicked = "";
  let spotlightTimer = null;
  let chipTimer = null;

  let spotIndex = 0;
  const SPOT_MS = 3600;
  const SPOT_LAST_MS = 7500;

  function renderSpotlight(text) {
    const finale = text === capabilities[capabilities.length - 1];
    spotlightWord.classList.toggle("is-finale", finale);
    if (!finale) {
      spotlightWord.textContent = text;
      return;
    }
    spotlightWord.textContent = "";
    let n = 0;
    text.split(" ").forEach((word, wi, arr) => {
      const w = document.createElement("span");
      w.className = "fin-word";
      Array.from(word).forEach((ch) => {
        const c = document.createElement("span");
        c.className = "fin-char";
        c.textContent = ch;
        c.style.setProperty("--n", n++);
        w.appendChild(c);
      });
      spotlightWord.appendChild(w);
      if (wi < arr.length - 1) spotlightWord.appendChild(document.createTextNode(" "));
    });
  }

  let scrambleRaf = null;
  const GLITCH = "abcçdefghijklmnoöprsştuüvyz";

  // Smooth decode: letters soften into look-alike letters (same font, same size),
  // preserving spaces so words never merge or jump lines abruptly.
  function showSpotlight(text) {
    if (!spotlightWord) return;
    cancelAnimationFrame(scrambleRaf);
    const from = spotlightWord.textContent || "";
    const len = Math.max(from.length, text.length);
    const cells = Array.from({ length: len }, (_, i) => {
      const pos = i / Math.max(1, len - 1);
      const start = Math.round(pos * 8 + Math.random() * 4);
      return { from: from[i] || "", to: text[i] || "", start, end: start + 7 + Math.floor(Math.random() * 5), ch: "" };
    });
    spotlightWord.classList.remove("is-finale");
    let frame = 0;
    let last = 0;
    function tick(now) {
      if (now - last < 26) { scrambleRaf = requestAnimationFrame(tick); return; }
      last = now;
      let out = "";
      let done = 0;
      for (const c of cells) {
        if (frame >= c.end) {
          done++;
          out += c.to;
        } else if (frame >= c.start) {
          if (c.to === " ") out += " ";
          else if (!c.to) out += "";
          else {
            if (!c.ch || Math.random() < 0.45) c.ch = GLITCH[Math.floor(Math.random() * GLITCH.length)];
            out += `<i class="g">${c.ch}</i>`;
          }
        } else {
          out += c.from;
        }
      }
      spotlightWord.innerHTML = out;
      frame++;
      if (done < cells.length) scrambleRaf = requestAnimationFrame(tick);
      else renderSpotlight(text);
    }
    scrambleRaf = requestAnimationFrame(tick);
  }

  function scheduleSpotlight() {
    clearTimeout(spotlightTimer);
    const wait = spotIndex === capabilities.length - 1 ? SPOT_LAST_MS : SPOT_MS;
    spotlightTimer = setTimeout(() => {
      if (!isPaused) {
        spotIndex = (spotIndex + 1) % capabilities.length;
        showSpotlight(capabilities[spotIndex]);
      }
      scheduleSpotlight();
    }, wait);
  }

  function spawnFloatingChip() {
    if (!streamLayer || isPaused || prefersReducedMotion) return;

    const chip = document.createElement("span");
    chip.className = "stream-chip";
    chip.textContent = chipLabels[Math.floor(Math.random() * chipLabels.length)];

    // Pick a position that avoids overlapping the central card
    let left = 10 + Math.random() * 80;
    let top = 12 + Math.random() * 76;
    const inCenterX = left > 31 && left < 69;
    const inCenterY = top > 30 && top < 70;
    if (inCenterX && inCenterY) {
      if (Math.random() < 0.5) {
        top = Math.random() < 0.5 ? 10 + Math.random() * 16 : 74 + Math.random() * 16;
      } else {
        left = Math.random() < 0.5 ? 8 + Math.random() * 19 : 73 + Math.random() * 19;
      }
    }

    const rot = (-7 + Math.random() * 14).toFixed(1);
    const size = (0.78 + Math.random() * 0.34).toFixed(2);
    const dur = (4.4 + Math.random() * 1.6).toFixed(2);
    const accent = accents[Math.floor(Math.random() * accents.length)];

    chip.style.left = `${left}%`;
    chip.style.top = `${top}%`;
    chip.style.fontSize = `${size}rem`;
    chip.style.setProperty("--rot", `${rot}deg`);
    chip.style.setProperty("--dur", `${dur}s`);
    chip.style.setProperty("--accent", accent);

    streamLayer.appendChild(chip);

    // Clean up chip after animation
    setTimeout(() => {
      chip.remove();
    }, Number(dur) * 1000 + 80);

    // Guard max live DOM chips
    while (streamLayer.children.length > 10) {
      streamLayer.firstElementChild.remove();
    }
  }

  function startStreams() {
    stopStreams();
    // Seed a quick burst immediately so stage feels alive on arrival
    for (let i = 0; i < 4; i++) {
      setTimeout(spawnFloatingChip, i * 160);
    }
    if (spotlightWord) renderSpotlight(capabilities[spotIndex]);
    scheduleSpotlight();
    chipTimer = setInterval(spawnFloatingChip, 1200);
  }

  function stopStreams() {
    if (spotlightTimer) clearTimeout(spotlightTimer);
    if (chipTimer) clearInterval(chipTimer);
    spotlightTimer = null;
    chipTimer = null;
  }

  if (toggleBtn && toggleLabel) {
    toggleBtn.addEventListener("click", () => {
      isPaused = !isPaused;
      toggleBtn.setAttribute("aria-pressed", String(isPaused));
      toggleLabel.textContent = isPaused ? "Akışı Başlat" : "Akışı Durdur";
    });
  }

  // Start the stream only when the section scrolls into view (and rewind on re-entry)
  const stageEl = document.getElementById("capabilities-stage");
  if (stageEl && !prefersReducedMotion) {
    if (spotlightWord) spotlightWord.textContent = "";
    new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            spotIndex = 0;
            startStreams();
          } else {
            stopStreams();
            if (streamLayer) streamLayer.innerHTML = "";
            if (spotlightWord) spotlightWord.textContent = "";
          }
        }
      },
      { threshold: 0.4 }
    ).observe(stageEl);
  } else if (spotlightWord) {
    renderSpotlight(capabilities[0]);
  }

  /* =========================================================
     6. Custom Cursor: Data Analyst Precision Reticle + X/Y Coords
     ========================================================= */
  const hasFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const cursorRoot = document.getElementById("custom-cursor");
  const cursorDot = document.getElementById("cursor-dot");
  const cursorRing = document.getElementById("cursor-ring");
  const cursorCoords = document.getElementById("cursor-coords");
  const cursorLabel = document.getElementById("cursor-label");

  if (hasFinePointer && cursorRoot && cursorDot && cursorRing && cursorCoords) {
    document.body.classList.add("has-custom-cursor");

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let scale = 1;
    let targetScale = 1;
    let hasMoved = false;

    const pad3 = (n) => String(Math.max(0, Math.round(n))).padStart(3, "0");

    function updateCursorState(target) {
      if (!target || !(target instanceof Element)) return;
      const inProject = target.closest(".project-card");
      const inButton = target.closest("button, a, .control-pill, .lightbox-close");
      const inHeroTitle = target.closest(".hero-name");

      cursorRoot.classList.toggle("is-project", Boolean(inProject));
      cursorRoot.classList.toggle("is-interactive", Boolean(!inProject && inButton));
      cursorRoot.classList.toggle("is-hero-title", Boolean(!inProject && !inButton && inHeroTitle));

      if (cursorLabel && inProject) {
        const idx = inProject.getAttribute("data-project-index") || "";
        cursorLabel.textContent = idx ? `İNCELE ${idx}` : "İNCELE";
      }
    }

    window.addEventListener(
      "pointermove",
      (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        if (!hasMoved) {
          hasMoved = true;
          ringX = mouseX;
          ringY = mouseY;
          cursorRoot.classList.add("is-visible");
        }
        cursorDot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
        cursorCoords.textContent = `${pad3(mouseX)} · ${pad3(mouseY)}`;
        updateCursorState(e.target);
      },
      { passive: true }
    );

    document.addEventListener("pointerleave", () => {
      cursorRoot.classList.remove("is-visible");
    });

    document.addEventListener("pointerenter", () => {
      if (hasMoved) cursorRoot.classList.add("is-visible");
    });

    window.addEventListener("pointerdown", () => {
      cursorRoot.classList.add("is-down");
      targetScale = 0.84;
    });

    window.addEventListener("pointerup", () => {
      cursorRoot.classList.remove("is-down");
      targetScale = 1;
    });

    // Keep cursor state accurate when scrolling under a stationary pointer
    window.addEventListener(
      "scroll",
      () => {
        if (!hasMoved) return;
        const under = document.elementFromPoint(mouseX, mouseY);
        updateCursorState(under);
      },
      { passive: true }
    );

    function animateCursor() {
      const ease = prefersReducedMotion ? 1 : 0.19;
      ringX += (mouseX - ringX) * ease;
      ringY += (mouseY - ringY) * ease;
      scale += (targetScale - scale) * 0.24;

      cursorRing.style.transform = `translate3d(${ringX.toFixed(1)}px, ${ringY.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
      cursorCoords.style.transform = `translate3d(${(ringX + 26).toFixed(1)}px, ${(ringY + 20).toFixed(1)}px, 0)`;

      requestAnimationFrame(animateCursor);
    }

    animateCursor();
  }

  /* =========================================================
     7. Nav bar: sits under hero role, docks left on scroll
     ========================================================= */
  const siteNav = document.getElementById("site-nav");
  if (siteNav) {
    const roleEl = document.querySelector(".hero-role");
    const links = Array.from(siteNav.querySelectorAll(".nav-link"));
    const sections = links.map((l) => document.getElementById(l.dataset.target));

    function placeNav() {
      if (!roleEl) return;
      const wasDocked = siteNav.classList.contains("is-docked");
      if (window.scrollY < 8 && !wasDocked) {
        const r = roleEl.getBoundingClientRect();
        siteNav.style.setProperty("--nav-top", `${Math.round(r.bottom + 34)}px`);
      }
    }

    function updateNav() {
      siteNav.classList.toggle("is-docked", window.scrollY > 24);
      const mid = window.innerHeight * 0.45;
      let active = -1;
      sections.forEach((s, i) => {
        if (s && s.getBoundingClientRect().top < mid) active = i;
      });
      links.forEach((l, i) => l.classList.toggle("is-active", i === active));
    }

    placeNav();
    updateNav();
    window.addEventListener("resize", () => { placeNav(); updateNav(); });
    window.addEventListener("scroll", updateNav, { passive: true });
    window.addEventListener("load", placeNav);
  }
})();
