const solutionData = {
  stressors: {
    badge: "SOLUTION 01 · STRESSORS",
    title: "Stressors & Burnout Recovery",
    description:
      "Supportive 1-on-1 sessions designed for adolescents and young adults navigating academic pressure, social transitions, and everyday overwhelm.",
    points: [
      "Targeted strategies for academic, family, and digital stress",
      "Practical nervous-system resets between sessions",
      "Flexible pacing tailored to your weekly schedule"
    ]
  },
  trauma: {
    badge: "SOLUTION 02 · TRAUMA",
    title: "Trauma-Informed Therapy",
    description:
      "Safe, grounded clinical guidance that respects emotional boundaries while helping clients process past events at a sustainable pace.",
    points: [
      "Compassionate, non-judgmental therapeutic space",
      "Stabilization and safety tools before deeper work",
      "Specialized support for youth and young adults"
    ]
  },
  coping: {
    badge: "SOLUTION 03 · COPING",
    title: "Coping & Emotional Resilience",
    description:
      "Build durable habits for handling anxiety, mood shifts, and high-pressure moments with clarity and confidence.",
    points: [
      "Actionable cognitive and behavioral coping frameworks",
      "Real-world habit building for daily routines",
      "Clear reflection tools after every session"
    ]
  },
  career: {
    badge: "SOLUTION 04 · CAREER",
    title: "Career & Direction Coaching-Therapy",
    description:
      "Navigate major academic choices, early-career transitions, and identity questions without losing sight of mental well-being.",
    points: [
      "Clarity around strengths, values, and next steps",
      "Support for imposter feelings and decision fatigue",
      "Structured guidance for students and young professionals"
    ]
  },
  process: {
    badge: "SOLUTION 05 · THE THERAPY PROCESS",
    title: "The Therapy Process",
    description:
      "A clear, modern process built to strip away clinical friction—from initial matching to active 1-on-1 sessions and ongoing progress.",
    points: [
      "Step 1: Quick intake focused on your goals and comfort",
      "Step 2: Priority matching or immediate tier onboarding",
      "Step 3: Focused 1-on-1 sessions designed to leave you feeling better"
    ]
  }
};

const solutionCards = document.querySelectorAll(".solution-card");
const detailBadge = document.getElementById("detailBadge");
const detailTitle = document.getElementById("detailTitle");
const detailDescription = document.getElementById("detailDescription");
const detailPoints = document.getElementById("detailPoints");

solutionCards.forEach((card) => {
  card.addEventListener("click", () => {
    solutionCards.forEach((c) => {
      c.classList.remove("active");
      c.setAttribute("aria-selected", "false");
    });
    card.classList.add("active");
    card.setAttribute("aria-selected", "true");

    const key = card.dataset.solution;
    const item = solutionData[key];
    if (!item) return;

    detailBadge.textContent = item.badge;
    detailTitle.textContent = item.title;
    detailDescription.textContent = item.description;
    detailPoints.innerHTML = item.points.map((pt) => `<li>${pt}</li>`).join("");
  });
});

const modal = document.getElementById("inquiryModal");
const closeModalBtn = document.getElementById("closeModalBtn");
const doneModalBtn = document.getElementById("doneModalBtn");
const selectedTierInput = document.getElementById("selectedTierInput");
const modalSubtitle = document.getElementById("modalSubtitle");
const consultationForm = document.getElementById("consultationForm");
const modalConfirmation = document.getElementById("modalConfirmation");
const confirmedTierLabel = document.getElementById("confirmedTierLabel");

function openInquiryModal(tierLabel) {
  const label = tierLabel || "General Consultation";
  selectedTierInput.value = label;
  confirmedTierLabel.textContent = label;
  modalSubtitle.textContent = `Selected option: ${label}. Share your details below to connect with our team.`;
  consultationForm.hidden = false;
  modalConfirmation.hidden = true;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

function closeInquiryModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

document.querySelectorAll("[data-tier]").forEach((el) => {
  el.addEventListener("click", () => {
    openInquiryModal(el.dataset.tier);
  });
});

document.querySelectorAll("[data-select-tier]").forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    openInquiryModal(link.dataset.selectTier);
  });
});

closeModalBtn.addEventListener("click", closeInquiryModal);
doneModalBtn.addEventListener("click", closeInquiryModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeInquiryModal();
});

consultationForm.addEventListener("submit", (e) => {
  e.preventDefault();
  consultationForm.hidden = true;
  modalConfirmation.hidden = false;
  consultationForm.reset();
});

const copyToast = document.getElementById("copyToast");
let toastTimer;

document.querySelectorAll("[data-copy]").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const text = btn.dataset.copy;
    try {
      await navigator.clipboard.writeText(text);
    } catch (_) {
      const temp = document.createElement("textarea");
      temp.value = text;
      document.body.appendChild(temp);
      temp.select();
      document.execCommand("copy");
      document.body.removeChild(temp);
    }
    copyToast.textContent = `Copied to clipboard: ${text}`;
    copyToast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      copyToast.classList.remove("show");
    }, 2400);
  });
});

// Playful interactive pixel background (sprite + drifting pixel blocks + cursor trail + click ripples)
(function initPixelBackground() {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReducedMotion) return;

  const canvas = document.createElement("canvas");
  canvas.id = "pixelBackgroundCanvas";
  canvas.setAttribute("aria-hidden", "true");
  Object.assign(canvas.style, {
    position: "fixed",
    inset: "0",
    width: "100vw",
    height: "100vh",
    pointerEvents: "none",
    zIndex: "1"
  });
  document.body.prepend(canvas);

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const PIXEL = 5;
  const spriteFrames = [
    [
      "..1111..",
      ".122221.",
      "12322321",
      "12222221",
      "11222211",
      ".11..11.",
      "11....11",
      "........"
    ],
    [
      "........",
      "..1111..",
      ".122221.",
      "12322321",
      "12222221",
      ".111111.",
      "..11..11",
      ".11....11"
    ]
  ];

  const palette = {
    "1": "#7be05b",
    "2": "#e5ffd9",
    "3": "#260500"
  };

  const bot = {
    x: 90,
    y: 180,
    vx: 0,
    vy: 0,
    targetX: null,
    targetY: null,
    hopPhase: 0,
    frameIdx: 0,
    frameTimer: 0,
    happyTimer: 0
  };

  const bursts = [];
  const trails = [];
  const rings = [];

  const ambientBlocks = Array.from({ length: 18 }, (_, i) => ({
    x: ((i * 173) % 1200) + 20,
    y: ((i * 211) % 800) + 20,
    size: i % 3 === 0 ? 10 : i % 2 === 0 ? 8 : 6,
    baseVx: (i % 2 === 0 ? 1 : -1) * (0.18 + (i % 4) * 0.06),
    baseVy: -0.14 - (i % 3) * 0.07,
    vx: 0,
    vy: 0,
    phase: i * 0.7,
    color: i % 3 === 0 ? "rgba(184, 245, 157, 0.24)" : i % 2 === 0 ? "rgba(229, 255, 217, 0.18)" : "rgba(255, 190, 175, 0.16)"
  }));

  let lastTrailTime = 0;

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(window.innerWidth * dpr);
    canvas.height = Math.floor(window.innerHeight * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.imageSmoothingEnabled = false;

    ambientBlocks.forEach((b) => {
      b.x = Math.min(b.x, Math.max(20, window.innerWidth - 20));
      b.y = Math.min(b.y, Math.max(20, window.innerHeight - 20));
    });
  }

  function spawnPixelBurst(x, y, count = 8) {
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const speed = 1.4 + Math.random() * 2.4;
      bursts.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.8,
        size: PIXEL * (Math.random() > 0.5 ? 1 : 0.8),
        life: 26 + Math.floor(Math.random() * 12),
        color: i % 2 === 0 ? "#b8f59d" : "#e5ffd9"
      });
    }
  }

  function spawnPixelRing(x, y) {
    rings.push({
      x,
      y,
      radius: 8,
      maxRadius: 42,
      life: 24,
      maxLife: 24,
      dots: 12
    });
  }

  window.addEventListener("mousemove", (e) => {
    bot.targetX = e.clientX + 28;
    bot.targetY = e.clientY + 24;

    // Nudge nearby ambient pixel blocks gently away from the cursor
    ambientBlocks.forEach((b) => {
      const dx = b.x - e.clientX;
      const dy = b.y - e.clientY;
      const dist = Math.hypot(dx, dy);
      if (dist > 0 && dist < 110) {
        const push = ((110 - dist) / 110) * 0.55;
        b.vx += (dx / dist) * push;
        b.vy += (dy / dist) * push;
      }
    });

    const now = performance.now();
    if (now - lastTrailTime > 55) {
      lastTrailTime = now;
      trails.push({
        x: e.clientX + (Math.random() - 0.5) * 10,
        y: e.clientY + (Math.random() - 0.5) * 10,
        size: 5,
        life: 16,
        maxLife: 16,
        color: trails.length % 2 === 0 ? "#b8f59d" : "#e5ffd9"
      });
    }
  });

  window.addEventListener("click", (e) => {
    bot.targetX = e.clientX;
    bot.targetY = e.clientY - 14;
    bot.happyTimer = 28;
    spawnPixelBurst(e.clientX, e.clientY, 8);
    spawnPixelRing(e.clientX, e.clientY);
  });

  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();

  function drawSprite(x, y, frameIndex) {
    const grid = spriteFrames[frameIndex % spriteFrames.length];
    const drawX = Math.round(x);
    const drawY = Math.round(y);

    for (let r = 0; r < grid.length; r++) {
      const row = grid[r];
      for (let c = 0; c < row.length; c++) {
        const cell = row[c];
        if (!palette[cell]) continue;
        ctx.fillStyle = palette[cell];
        ctx.fillRect(drawX + c * PIXEL, drawY + r * PIXEL, PIXEL, PIXEL);
      }
    }
  }

  let lastTime = performance.now();
  function tick(now) {
    const dt = Math.min((now - lastTime) / 16.67, 2);
    lastTime = now;

    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    // 1. Drifting ambient pixel blocks in the background
    ambientBlocks.forEach((b, idx) => {
      b.vx = b.vx * Math.pow(0.94, dt) + b.baseVx * 0.06;
      b.vy = b.vy * Math.pow(0.94, dt) + b.baseVy * 0.06;
      b.x += (b.vx + Math.sin(now * 0.001 + b.phase) * 0.16) * dt;
      b.y += b.vy * dt;

      if (b.y < -20) {
        b.y = window.innerHeight + 16;
        b.x = ((idx * 197 + Math.floor(now * 0.02)) % Math.max(100, window.innerWidth - 40)) + 20;
      } else if (b.y > window.innerHeight + 24) {
        b.y = -16;
      }

      if (b.x < -20) b.x = window.innerWidth + 16;
      if (b.x > window.innerWidth + 24) b.x = -16;

      ctx.fillStyle = b.color;
      ctx.fillRect(Math.round(b.x), Math.round(b.y), b.size, b.size);
    });

    // 2. Subtle pixel cursor trail
    for (let i = trails.length - 1; i >= 0; i--) {
      const t = trails[i];
      t.y -= 0.45 * dt;
      t.life -= dt;
      if (t.life <= 0) {
        trails.splice(i, 1);
        continue;
      }
      ctx.globalAlpha = Math.max(0, (t.life / t.maxLife) * 0.55);
      ctx.fillStyle = t.color;
      ctx.fillRect(Math.round(t.x), Math.round(t.y), t.size, t.size);
      ctx.globalAlpha = 1;
    }

    // 3. Expanding pixel ring on click
    for (let i = rings.length - 1; i >= 0; i--) {
      const r = rings[i];
      r.radius += ((r.maxRadius - r.radius) * 0.16 + 0.8) * dt;
      r.life -= dt;
      if (r.life <= 0) {
        rings.splice(i, 1);
        continue;
      }
      const alpha = Math.max(0, (r.life / r.maxLife) * 0.75);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = "#e5ffd9";
      for (let d = 0; d < r.dots; d++) {
        const ang = (Math.PI * 2 * d) / r.dots + (r.maxLife - r.life) * 0.04;
        const px = Math.round(r.x + Math.cos(ang) * r.radius);
        const py = Math.round(r.y + Math.sin(ang) * r.radius);
        ctx.fillRect(px, py, 4, 4);
      }
      ctx.globalAlpha = 1;
    }

    // 4. Main interactive pixel companion
    const idleX = window.innerWidth * 0.84 + Math.cos(now * 0.0012) * 26;
    const idleY = window.innerHeight * 0.32 + Math.sin(now * 0.0018) * 18;
    const destX = bot.targetX !== null ? bot.targetX : idleX;
    const destY = bot.targetY !== null ? bot.targetY : idleY;

    const dx = destX - bot.x;
    const dy = destY - bot.y;
    const dist = Math.hypot(dx, dy);

    if (dist > 6) {
      bot.vx += dx * 0.0045 * dt;
      bot.vy += dy * 0.0045 * dt;
    } else if (bot.targetX !== null && bot.happyTimer <= 0) {
      bot.targetX = null;
      bot.targetY = null;
    }

    const damping = Math.pow(0.88, dt);
    bot.vx *= damping;
    bot.vy *= damping;
    bot.x += bot.vx * dt;
    bot.y += bot.vy * dt;

    bot.x = Math.max(12, Math.min(window.innerWidth - 52, bot.x));
    bot.y = Math.max(12, Math.min(window.innerHeight - 52, bot.y));

    const speed = Math.hypot(bot.vx, bot.vy);
    bot.hopPhase += (0.06 + speed * 0.04) * dt;
    const hopOffset = Math.abs(Math.sin(bot.hopPhase)) * (bot.happyTimer > 0 ? 9 : 4);

    bot.frameTimer += dt;
    if (bot.frameTimer > (bot.happyTimer > 0 ? 7 : 14)) {
      bot.frameIdx = (bot.frameIdx + 1) % spriteFrames.length;
      bot.frameTimer = 0;
    }
    if (bot.happyTimer > 0) {
      bot.happyTimer -= dt;
    }

    drawSprite(bot.x, bot.y - hopOffset, bot.frameIdx);

    // 5. Click pixel bursts
    for (let i = bursts.length - 1; i >= 0; i--) {
      const p = bursts[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 0.08 * dt;
      p.life -= dt;

      if (p.life <= 0) {
        bursts.splice(i, 1);
        continue;
      }

      ctx.globalAlpha = Math.max(0, Math.min(1, p.life / 24));
      ctx.fillStyle = p.color;
      ctx.fillRect(Math.round(p.x), Math.round(p.y), Math.round(p.size), Math.round(p.size));
      ctx.globalAlpha = 1;
    }

    requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
})();